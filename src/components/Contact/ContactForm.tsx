"use client";
import { PrimaryButton } from '@/components/Buttons/Primary';
import CustomInput from '@/components/Form/CustomInput';
import CustomSelect from '@/components/Form/CustomSelect';
import CustomTextarea from '@/components/Form/CustomTextarea';
import { site } from '@/config/site';
import { ContactMessage, ContactResult, sendContactMessage } from '@/utils/sendContactMessage';
import { PARTNERSHIP_REASON, reasonItems, SupportContactValidatorSchema } from '@/utils/validator/SupportContactValidatorSchema';
import { Formik, FormikProps } from "formik";
import { useEffect, useRef, useState } from 'react';

const statusMessages: Record<ContactResult | 'error', { text: string; style: string }> = {
  sent: { text: 'Mensagem enviada com sucesso! Obrigado pelo seu contacto.', style: 'bg-green-50 text-green-800' },
  whatsapp: { text: 'Abrimos o WhatsApp com a sua mensagem. Toque em enviar para a concluir.', style: 'bg-primary-50 text-primary-900' },
  error: { text: `Não foi possível enviar a mensagem. Tente novamente ou ligue para ${site.phones[0].label}.`, style: 'bg-red-50 text-red-800' },
};

const ContactForm = () => {
  const [status, setStatus] = useState<ContactResult | 'error' | null>(null);
  const formRef = useRef<FormikProps<ContactMessage>>(null);

  // /fale-connosco/?motivo=parceria abre o formulário com o motivo já escolhido.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('motivo') === 'parceria') {
      formRef.current?.setFieldValue('reason', PARTNERSHIP_REASON, false);
    }
  }, []);

  return (
    <Formik
      innerRef={formRef}
              initialValues={{
                name: '',
                email: '',
                phone: '',
                reason: '',
                subject: '',
                message: ''
              }}
              validationSchema={SupportContactValidatorSchema}
              onSubmit={async (values, { resetForm }) => {
        setStatus(null);
        try {
          const result = await sendContactMessage(values);
          setStatus(result);
          if (result === 'sent') resetForm();
        } catch (error) {
          console.error(error);
          setStatus('error');
        }
      }}
            >
              {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting }) => (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h1 className="text-3xl font-semibold">Envie-nos a Sua Mensagem</h1>
                    <p className="mt-4 text-black-950 leading-relaxed">
                      {site.contactEndpoint
                        ? 'Preencha o formulário abaixo e a nossa equipa responderá o mais breve possível.'
                        : 'Preencha o formulário abaixo. Ao continuar, o WhatsApp abre com a sua mensagem pronta a enviar.'}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <CustomInput
                      label="Nome Completo *"
                      id='name'
                      name='name'
                      autoComplete='name'
                      type='text'
                      value={values.name}
                      onChange={handleChange('name')}
                      onBlur={handleBlur('name')}
                      placeholder="Introduza o seu nome completo"
                      error={touched.name && errors.name ? errors.name : ''}
                    />
                    <CustomInput
                      label="Seu Email *"
                      id='email'
                      name='email'
                      type='email'
                      autoComplete='email'
                      value={values.email}
                      onChange={handleChange('email')}
                      onBlur={handleBlur('email')}
                      placeholder={'nome@exemplo.com'}
                      error={touched.email && errors.email ? errors.email : ''}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <CustomInput
                      label="Telefone (Opcional)"
                      id='phone'
                      name='phone'
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={handleChange('phone')}
                      onBlur={handleBlur('phone')}
                      placeholder="(+258) Seu número"
                      error={touched.phone && errors.phone ? errors.phone : ''}
                    />
                  </div>

                  <CustomSelect
                    id="reason"
                    name='reason'
                    label="Motivo do Contacto *"
                    value={values.reason}
                    items={reasonItems}
                    onChange={handleChange('reason')}
                    onBlur={handleBlur('reason')}
                    error={touched.reason && errors.reason ? errors.reason : ''}
                  />

                  <CustomInput
                    label="Assunto (Opcional)"
                    id='subject'
                    name='subject'
                    type='text'
                    value={values.subject}
                    onChange={handleChange('subject')}
                    onBlur={handleBlur('subject')}
                    placeholder="Resumo breve da sua questão"
                    error={touched.subject && errors.subject ? errors.subject : ''}
                  />

                  <CustomTextarea
                    label="Sua Mensagem *"
                    id='message'
                    name='message'
                    value={values.message}
                    rows={6}
                    onChange={handleChange('message')}
                    onBlur={handleBlur('message')}
                    placeholder="Descreva a sua questão ou sugestão em detalhe..."
                    error={touched.message && errors.message ? errors.message : ''}
                  />

                  <div className="flex items-center justify-end space-x-4">
                    <div className="w-64">
                      <PrimaryButton
                        type="submit"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'A enviar...' : site.contactEndpoint ? 'Enviar Mensagem' : 'Continuar no WhatsApp'}
                      </PrimaryButton>
                    </div>
                  </div>
                  <div role="status">
                    {status && <p className={`rounded-lg p-4 ${statusMessages[status].style}`}>{statusMessages[status].text}</p>}
                  </div>
                </form>
              )}
            </Formik>
  );
};

export default ContactForm;
