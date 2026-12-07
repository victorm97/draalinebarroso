import React from 'react';
import { LegalPageLayout } from './LegalPageLayout';

export const TermsPage: React.FC = () => {
  return (
    <LegalPageLayout eyebrow="Institucional" title="Termos de Uso">
      <p>
        Este site tem caráter exclusivamente informativo e institucional, em
        conformidade com o Código de Ética e Disciplina da Ordem dos Advogados
        do Brasil (OAB).
      </p>
      <h2>1. Finalidade das Informações</h2>
      <p>
        Os conteúdos publicados pela Dra. Aline Barroso (OAB/SP 498.466) têm
        objetivo meramente informativo e não substituem consulta jurídica
        individualizada para análise de casos concretos.
      </p>
      <h2>2. Relação Advogado-Cliente</h2>
      <p>
        O simples envio de mensagens pelos canais de contato disponibilizados
        neste site não estabelece automaticamente relação contratual de
        prestação de serviços advocatícios.
      </p>
      <h2>3. Propriedade Intelectual</h2>
      <p>
        Todos os textos, elementos visuais e marca presentes neste site são
        protegidos pela legislação vigente, sendo vedada sua reprodução sem
        autorização prévia.
      </p>
    </LegalPageLayout>
  );
};
