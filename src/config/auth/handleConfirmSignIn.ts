import { confirmSignIn } from 'aws-amplify/auth';

interface ConfirmSignUpParameters {
  challengeResponse: string;
}

async function handleConfirmSignIn({ challengeResponse }: ConfirmSignUpParameters) {
  try {
    await confirmSignIn({
      challengeResponse,
    });

  } catch (error) {
    console.log('error confirming sign In', error);
    throw error;
  }
}

export default handleConfirmSignIn;