import { getUrl } from "aws-amplify/storage";

interface GetFileUrlProps {
  path: string;
}

async function getFileUrl({ path }: GetFileUrlProps) {
  const result = await getUrl({ path });

  return result;
}

export default getFileUrl;