INSERT OR IGNORE INTO departments (name,slug) VALUES
('Diretoria Geral','diretoria-geral'),('Tecnologia da Informação','tecnologia-da-informacao'),('Perdas Comerciais','perdas-comerciais'),('Assistência Social','assistencia-social'),('Controladoria','controladoria'),('Licitações','licitacoes'),('Fiscalização','fiscalizacao'),('Recursos Humanos','recursos-humanos'),('Suprimentos','suprimentos'),('Atendimento','atendimento'),('Saneamento','saneamento'),('Contabilidade','contabilidade');

INSERT OR IGNORE INTO system_settings (key,value_json,category,description) VALUES
('approval.require_controladoria','true','GOVERNANCE','Exige parecer da Controladoria antes da Diretoria'),
('projects.allow_public','false','GOVERNANCE','Permite projetos no portal de transparência'),
('ideas.premoderation','true','MODERATION','Modera ideias antes da publicação'),
('portfolio.red_threshold','10','MONITORING','Dias de atraso para sinal vermelho'),
('ui.locale','"pt-BR"','EXPERIENCE','Idioma oficial da aplicação'),
('ui.currency','"BRL"','EXPERIENCE','Moeda oficial da aplicação');

INSERT OR IGNORE INTO integrations (key,name,status,config_json) VALUES
('institutional_email','E-mail institucional','AVAILABLE','{}'),
('sei','SEI / Processo eletrônico','DISABLED','{}'),
('erp','ERP contábil','DISABLED','{}'),
('govbr_signer','Assinador Gov.br','PLANNED','{}');
