import React from 'react';
import { LegalPageLayout } from './LegalPageLayout';

export const PrivacyPage: React.FC = () => {
  return (
    <LegalPageLayout eyebrow="Institucional" title="Política de Privacidade">
      <p>
        A privacidade e a proteção dos dados pessoais dos visitantes e clientes
        são tratadas com seriedade e em conformidade com a Lei Geral de Proteção
        de Dados Pessoais (Lei nº 13.709/2018 – LGPD).
      </p>
      <h2>1. Coleta e Uso de Dados</h2>
      <p>
        Os dados eventualmente informados por meio dos canais de contato
        (WhatsApp ou e-mail) são utilizados exclusivamente para atendimento da
        solicitação e prestação de informações jurídicas.
      </p>
      <h2>2. Sigilo Profissional</h2>
      <p>
        Todas as informações compartilhadas no contexto de atendimento jurídico
        são protegidas pelo dever de sigilo profissional previsto no Estatuto da
        Advocacia e da OAB.
      </p>
      <h2>3. Contato do Encarregado</h2>
      <p>
        Para esclarecimentos ou solicitações relacionadas aos seus dados
        pessoais, entre em contato pelo e-mail alinebbarroso.adv@gmail.com.
      </p>
    </LegalPageLayout>
  );
};
