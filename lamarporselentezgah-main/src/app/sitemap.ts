import { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';
import { istanbulDistricts } from '@/lib/districts';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://lamarporselentezgah.com';

  const products = await prisma.product.findMany({ select: { slug: true, updatedAt: true } });
  const posts = await prisma.blogPost.findMany({ 
    where: { published: true }, 
    select: { slug: true, updatedAt: true } 
  });

  const productEntries = products.map((product) => ({
    url: `${baseUrl}/urunler/${product.slug}`,
    lastModified: product.updatedAt,
  }));

  const blogEntries = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt,
  }));

  const districtEntries = istanbulDistricts.map((district) => ({
    url: `${baseUrl}/hizmet-bolgelerimiz/${district.slug}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/urunler`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/iletisim`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/hizmet-bolgelerimiz`,
      lastModified: new Date(),
    },
    ...productEntries,
    ...blogEntries,
    ...districtEntries,
  ];
}
