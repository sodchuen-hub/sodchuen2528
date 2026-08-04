import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// หน้าที่ prerender ไว้จะถูกเก็บใน Cloudflare Assets แทนที่จะฝังลงในตัว Worker
// ทำให้ Worker เล็กพอสำหรับลิมิต 3 MiB ของแผนฟรี และไม่ต้องใช้ R2/KV ที่มีค่าใช้จ่าย
// (เว็บนี้ไม่มีหน้าแบบ revalidate จึงไม่ต้องเขียนแคชกลับตอน runtime)
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
