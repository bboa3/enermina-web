import { remove } from "aws-amplify/storage";

interface RemoveFileProps {
  path: string;
}

async function removeFile({ path }: RemoveFileProps) {
  const result = await remove({ path });

  return result;
}

export default removeFile;