"use client";
import { PrimaryButton } from '@/components/Buttons/Primary';
import CustomInput from '@/components/Form/CustomInput';
import CustomSelect from '@/components/Form/CustomSelect';
import CustomTextarea from '@/components/Form/CustomTextarea';
import Layout from "@/components/Layout";
import LoadingIndicatorModal from '@/components/LoadingIndicator';
import { useAlert } from '@/Context/AlertContext';
import useSupportContact from '@/hooks/create/useSupportContact';
import { reasonItems, SupportContactValidatorSchema } from '@/utils/validator/SupportContactValidatorSchema';
import { Formik } from "formik";
import React from 'react';

const ContactUsPage: React.FC = () => {
  const { showAlert } = useAlert();
  const { sendEmail } = useSupportContact();
  return (
    <Layout>
      <div className="w-full h-full flex-col items-center justify-center">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24 space-y-16">
          <section>
            <Formik
              initialValues={{
                name: '',
                email: '',
                phone: '',
                userType: '',
                reason: '',
                subject: '',
                message: ''
              }}
              validationSchema={SupportContactValidatorSchema}
              onSubmit={async (values, { resetForm }) => {
                try {
                  await sendEmail({
                    name: values.name,
                    email: values.email,
                    phone: values.phone,
                    subject: values.subject,
                    userType: values.userType,
                    reason: values.reason,
                    message: values.message
                  })

                  showAlert({
                    type: 'success',
                    message: 'Mensagem enviada com sucesso! Obrigado pelo seu contacto. Responderemos em breve, se necessário.'
                  })

                  resetForm();
                } catch (error) {
                  console.error(error);
                  showAlert({
                    type: 'error',
                    message: 'Ocorreu um erro ao enviar o email. Por favor, tente novamente mais tarde.'
                  });
                }
              }}
            >
              {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting }) => (
                <form onSubmit={handleSubmit} className="space-y-6 max-w-5xl mx-auto  bg-white">
                  <div>
                    <h2 className="text-3xl font-semibold">Envie-nos a Sua Mensagem</h2>
                    <p className="mt-4 text-black-950 leading-relaxed">
                      Preencha o formulário abaixo e a nossa equipa responderá o mais breve possível.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <CustomInput
                      label="Nome Completo *"
                      id='fullName'
                      name='fullName'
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
                      value={values.email}
                      onChange={handleChange('email')}
                      onBlur={handleBlur('email')}
                      placeholder={'Ex: 2bG2F@example.com'}
                      error={touched.email && errors.email ? errors.email : ''}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <CustomInput
                      label="Telefone (Opcional)"
                      id='phone'
                      name='phone'
                      type="tel"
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
                    defaultValue=""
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
                    error={touched.message && errors.message ? errors.subject : ''}
                  />

                  <div className="flex items-center justify-end space-x-4">
                    <div className="w-64">
                      <PrimaryButton
                        type="submit"
                        disabled={isSubmitting}
                      >
                        Enviar Mensagem
                      </PrimaryButton>
                    </div>
                  </div>
                  <LoadingIndicatorModal isModalOpen={isSubmitting} />
                </form>
              )}
            </Formik>
          </section>
        </div>
      </div>
    </Layout>
  );
}

export default ContactUsPage;