import { DocumentType, ImageType, S3Folder } from '@/@types/shared';
import downloadFile from '@/config/files/downloadFile';
import getFileUrl from '@/config/files/getFileUrl';
import removeFile from '@/config/files/removeFile';
import uploadFile from '@/config/files/uploadFile';
import { useAlert } from '@/Context/AlertContext';
import { generateRandomUniqueName } from '@/utils/generateRandomUniqueName';
import { useCallback, useState } from 'react';

interface UploadFileProps {
  file: File;
  folder: S3Folder;
  height?: number;
  width?: number;
}

function useStorage() {
  const { showAlert } = useAlert();
  const [loading, setLoading] = useState<boolean>(true);

  const upload = useCallback(async ({ file, folder, height, width }: UploadFileProps) => {
    setLoading(true);
    try {
      let contentType = file.type as ImageType | DocumentType;

      const extension = contentType === DocumentType.PDF ? '.pdf' :
        contentType === ImageType.WEBP ? '.webp' :
          contentType === ImageType.PNG ? '.png' :
            contentType === ImageType.JPG ? '.jpg' :
              '.jpeg'

      const uniqueId = generateRandomUniqueName(10);
      const name = `${uniqueId}${extension}`;

      if (contentType === ImageType.WEBP || contentType === ImageType.PNG || contentType === ImageType.JPG || contentType === ImageType.JPEG) {
        const arrayBuffer = await file.arrayBuffer();
        const imageBuffer = new Uint8Array(arrayBuffer);

        const result = await uploadFile({
          folder,
          file: imageBuffer,
          name: name,
          contentType: contentType
        });
        return { uploadedFilePath: result.path };
      } else {
        const result = await uploadFile({ file, name, folder, contentType });
        return { uploadedFilePath: result.path };
      }
    } catch (err) {
      showAlert({
        type: 'error',
        message: 'Não foi possível carregar o arquivo. Por favor, tente novamente mais tarde.'
      });
      console.error(err)
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const getUrl = useCallback(async (path: string) => {
    setLoading(true);

    try {
      return await getFileUrl({ path });
    } catch (err) {
      showAlert({
        type: 'error',
        message: 'Não foi possível carregar o arquivo. Por favor, tente novamente mais tarde.'
      });
      console.error(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, [getFileUrl]);

  const download = useCallback(async (path: string) => {
    setLoading(true);

    try {
      const result = await downloadFile({ path });
      return { downloadedFilePath: result.path };
    } catch (err) {
      showAlert({
        type: 'error',
        message: 'Não foi possível baixar o arquivo. Por favor, tente novamente mais tarde.'
      });
      console.error(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const remove = useCallback(async (path: string) => {
    setLoading(true);

    try {
      const result = await removeFile({ path });
      return { removedFilePath: result.path };
    } catch (err) {
      showAlert({
        type: 'error',
        message: 'Não foi possível remover o arquivo. Por favor, tente novamente mais tarde.'
      });
      console.error(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    upload,
    getUrl,
    download,
    remove,
  };
}

export default useStorage;
