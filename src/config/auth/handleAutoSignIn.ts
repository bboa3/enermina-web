import { autoSignIn } from 'aws-amplify/auth';

async function handleAutoSignIn() {
  try {
    return await autoSignIn();
  } catch (error: any) {
    throw error;
  }
}

export default handleAutoSignIn;