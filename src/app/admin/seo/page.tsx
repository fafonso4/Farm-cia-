import { db } from "@/db";
import { seoSettings } from "@/db/schema";
import SEOManagerClient from "./SEOManagerClient";

export default async function SEOManagerPage() {
  const settings = await db.select().from(seoSettings).orderBy(seoSettings.page);
  return <SEOManagerClient settings={settings} />;
}
