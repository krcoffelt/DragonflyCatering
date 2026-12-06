import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { blogPosts } from "@/lib/blog";
import { holidayDinner } from "@/lib/holiday-dinner";

const paths = [
  "",
  "/services",
  "/service-areas",
  "/service-areas/main-line-catering",
  "/service-areas/west-chester-catering",
  "/service-areas/exton-catering",
  "/service-areas/phoenixville-catering",
  "/custom-catering",
  "/wedding-catering-rehearsal-dinners-showers",
  "/corporate-catering",
  "/social-events",
  "/private-chef-experiences",
  "/event-bartending",
  "/office-lunch-catering",
  "/graduation-party-catering",
  "/shower-catering",
  "/grazing-tables",
  "/celebration-of-life-catering",
  "/dragonfly-event-space",
  "/preferred-venues",
  "/sample-menus",
  "/gallery",
  "/reviews",
  "/about",
  "/community",
  "/thanksgiving",
  holidayDinner.path,
  "/gift-cards",
  "/contact",
  "/privacy",
  "/blog",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const blogPaths = blogPosts.map((post) => `/blog/${post.slug}`);

  return [...paths, ...blogPaths].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === "" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/contact" ? 0.9 : path.startsWith("/blog/") ? 0.75 : 0.7,
  }));
}
