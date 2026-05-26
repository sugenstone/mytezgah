"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { parseBlock, type BlockType, type BlockData } from "@/lib/blocks";

const PAGE_PATHS: Record<string, string> = {
  home: "/",
  malzemeler: "/malzemeler",
  galeri: "/galeri",
  hakkimizda: "/hakkimizda",
  iletisim: "/iletisim",
  markalar: "/markalar",
  modeller: "/modeller",
};

function revalidatePage(page: string) {
  revalidatePath(PAGE_PATHS[page] ?? `/${page}`);
}

// ─── Read ─────────────────────────────────────────────────────────────────────

export async function getPageBlocks(page: string) {
  const assignments = await prisma.pageBlockOnPage.findMany({
    where: { page },
    orderBy: { order: "asc" },
    include: { block: { include: { pages: { select: { page: true } } } } },
  });
  return assignments.map((a) =>
    parseBlock({
      ...a.block,
      page,
      pages: a.block.pages.map((p) => p.page),
      order: a.order,
    })
  );
}

export async function getVisiblePageBlocks(page: string) {
  const assignments = await prisma.pageBlockOnPage.findMany({
    where: { page, block: { visible: true } },
    orderBy: { order: "asc" },
    include: { block: true },
  });
  return assignments.map((a) =>
    parseBlock({ ...a.block, page, pages: [page], order: a.order })
  );
}

// ─── Write ────────────────────────────────────────────────────────────────────

export async function createPageBlock(pages: string[], type: BlockType, data: BlockData) {
  const pageOrders = await Promise.all(
    pages.map(async (page) => {
      const last = await prisma.pageBlockOnPage.findFirst({
        where: { page },
        orderBy: { order: "desc" },
        select: { order: true },
      });
      return { page, order: (last?.order ?? -1) + 1 };
    })
  );
  await prisma.pageBlock.create({
    data: {
      type,
      data: JSON.stringify(data),
      pages: { create: pageOrders },
    },
  });
  for (const page of pages) revalidatePage(page);
  return { success: true };
}

export async function updatePageBlock(id: string, data: BlockData) {
  const block = await prisma.pageBlock.update({
    where: { id },
    data: { data: JSON.stringify(data) },
    include: { pages: { select: { page: true } } },
  });
  for (const { page } of block.pages) revalidatePage(page);
  return { success: true };
}

export async function updatePageBlockPages(id: string, newPages: string[]) {
  const current = await prisma.pageBlockOnPage.findMany({
    where: { blockId: id },
    select: { page: true },
  });
  const currentPages = current.map((p) => p.page);
  const toAdd = newPages.filter((p) => !currentPages.includes(p));
  const toRemove = currentPages.filter((p) => !newPages.includes(p));

  if (toRemove.length > 0) {
    await prisma.pageBlockOnPage.deleteMany({
      where: { blockId: id, page: { in: toRemove } },
    });
  }
  for (const page of toAdd) {
    const last = await prisma.pageBlockOnPage.findFirst({
      where: { page },
      orderBy: { order: "desc" },
      select: { order: true },
    });
    await prisma.pageBlockOnPage.create({
      data: { blockId: id, page, order: (last?.order ?? -1) + 1 },
    });
  }
  const allAffected = [...new Set([...currentPages, ...newPages])];
  for (const page of allAffected) revalidatePage(page);
  return { success: true };
}

export async function togglePageBlockVisibility(id: string) {
  const current = await prisma.pageBlock.findUniqueOrThrow({
    where: { id },
    select: { visible: true, pages: { select: { page: true } } },
  });
  await prisma.pageBlock.update({ where: { id }, data: { visible: !current.visible } });
  for (const { page } of current.pages) revalidatePage(page);
  return { success: true };
}

export async function deletePageBlock(id: string) {
  const block = await prisma.pageBlock.findUnique({
    where: { id },
    select: { pages: { select: { page: true } } },
  });
  const pages = block?.pages.map((p) => p.page) ?? [];
  await prisma.pageBlock.delete({ where: { id } });
  for (const page of pages) revalidatePage(page);
  return { success: true };
}

export async function removeBlockFromPage(blockId: string, page: string) {
  await prisma.pageBlockOnPage.delete({
    where: { blockId_page: { blockId, page } },
  });
  revalidatePage(page);
  return { success: true };
}

export async function reorderPageBlocks(page: string, orderedIds: string[]) {
  await Promise.all(
    orderedIds.map((blockId, order) =>
      prisma.pageBlockOnPage.update({
        where: { blockId_page: { blockId, page } },
        data: { order },
      })
    )
  );
  revalidatePage(page);
  return { success: true };
}
