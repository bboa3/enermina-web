import { downloadData } from "aws-amplify/storage";

interface DownloadFileProps {
  path: string;
}

async function downloadFile({ path }: DownloadFileProps) {
  const result = await downloadData({ path }).result;

  return result;
}

export default downloadFile;