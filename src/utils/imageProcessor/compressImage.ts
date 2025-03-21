import sharp from 'sharp';

interface Image {
  imageBuffer: Buffer | Uint8Array
  height: number
  width: number
}

export async function compressImage({ imageBuffer, height, width }: Image): Promise<Buffer> {
  try {
    const imagemin = (await import('imagemin')).default;
    const imageminWebp = (await import('imagemin-webp')).default;

    const processedImage = await sharp(imageBuffer)
      .resize(width, height, { fit: 'cover', position: 'centre' })
      .toFormat('webp', { quality: 95 })
      .toBuffer();

    const optimizedImage = await imagemin.buffer(processedImage, {
      plugins: [imageminWebp({ quality: 90 })]
    });

    return optimizedImage as Buffer;
  } catch (err) {
    console.error('Error during image processing:', err);
    throw err;
  }
}