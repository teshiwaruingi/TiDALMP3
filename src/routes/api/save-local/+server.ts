import { json } from '@sveltejs/kit';
import fs from 'fs';
import path from 'path';

import type { RequestEvent } from '@sveltejs/kit';

export async function POST({ request }: RequestEvent) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File;
        const filename = formData.get('filename') as string;

        if (!file || !filename) {
            return json({ error: 'Missing file or filename' }, { status: 400 });
        }

        // Standard path for saving TiDAL downloads
        const targetDir = '/Users/teshiwaruingi/Music/TiDALDownload';

        if (!fs.existsSync(targetDir)) {
            fs.mkdirSync(targetDir, { recursive: true });
        }

        const targetPath = path.join(targetDir, filename);
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        fs.writeFileSync(targetPath, buffer);

        return json({ success: true, path: targetPath });
    } catch (error) {
        console.error('Error saving file locally:', error);
        return json({ error: String(error) }, { status: 500 });
    }
}
