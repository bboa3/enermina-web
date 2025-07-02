import { useAlert } from '@/Context/AlertContext';
import { generateClient } from 'aws-amplify/data';
import { useCallback, useState } from 'react';

const client = generateClient<any>({
  authMode: 'identityPool'
});

interface SendEmailProps {
  name: string;
  email: string;
  phone: string;
  userType: string;
  reason: string;
  subject: string;
  message: string;
}

function useSupportContact() {
  const { showAlert } = useAlert();
  const [loading, setLoading] = useState<boolean>(false);

  const sendEmail = useCallback(async (data: SendEmailProps) => {
    setLoading(true);

    try {
      await handleSendEmail(data);
    } catch (err) {
      showAlert({
        type: 'error',
        message: 'Não foi possível criar o admin. Por favor, tente novamente mais tarde.'
      });
      console.error(err)
      return null;
    } finally {
      setLoading(false);
    }
  },
    [showAlert]
  );

  return {
    sendEmail,
    loading,
  };
}

async function handleSendEmail(data: SendEmailProps) {
  const { data: authUser, errors: authErrors } = await client.mutations.supportContactEmail({
    name: data.name,
    email: data.email,
    phone: data.phone,
    userType: data.userType,
    reason: data.reason,
    subject: data.subject,
    message: data.message
  }) as any

  if (authErrors) {
    throw new Error(authErrors[0].message);
  }

  return authUser?.content
}


export default useSupportContact;
