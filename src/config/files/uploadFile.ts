import { DocumentType, ImageType, S3Folder } from "@/@types/shared";
import { uploadData } from "aws-amplify/storage";

interface UploadFileProps {
  file: File | Buffer | Uint8Array;
  name: string;
  folder: S3Folder;
  contentType: ImageType | DocumentType;
}

async function uploadFile({ file, name, folder, contentType }: UploadFileProps) {
  const result = await uploadData({
    path: `${folder}/${name}`,
    data: file,
    options: {
      contentType
    }
  }).result;

  return result;
}

export default uploadFile;