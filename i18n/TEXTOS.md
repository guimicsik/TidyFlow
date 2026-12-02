# TidyFlow — Textos e Traduções (pt-BR / en-US)

> **Instruções:** Edite apenas as colunas **Português** e **English**. Não altere a coluna **chave**.
> Use `<br>` para quebra de linha e `\|` para barra vertical literal.
> Depois de editar, avise o agente para rodar `npm run i18n` e `npm test`.

## Painel Principal

| chave | Português | English |
| --- | --- | --- |
| `main.preset_label` | Preset | Preset |
| `main.preset_select_title` | Selecionar Preset de Estrutura de Pastas | Select Folder Structure Preset |
| `main.preset_builder_title` | Abrir Editor de Estrutura de Pastas, Labels e Filtros | Open Folder Structure, Labels & Filters Editor |
| `main.notice_ae` | Selecione as composições no painel antes de organizar. | Select compositions in the panel before organizing. |
| `main.notice_ppro` | Selecione as sequências no painel Project antes de organizar. | Select sequences in the Project panel before organizing. |
| `main.organize` | Organizar Projeto | Organize Project |
| `main.create_folders` | Criar pastas | Create Folders |
| `main.create_folders_title` | Cria a estrutura de pastas vazia do preset selecionado | Creates the empty folder structure of the selected preset |
| `main.org_media` | Org. Mídias | Org. Media |
| `main.org_media_title` | Organiza todas as mídias do projeto nas pastas do preset selecionado | Organizes all project media into the selected preset folders |
| `main.collect_files` | Collect Files | Collect Files |
| `main.collect_files_title` | Abrir a janela de Collect Files (Project Manager) | Open Collect Files window (Project Manager) |
| `main.save_before` | Salvar antes<br>de organizar | Save before<br>organizing |
| `main.save_before_title` | Salvar projeto antes de fazer esse ajuste | Save project before applying this change |
| `main.delete_empty` | Excluir pastas<br>vazias | Delete empty<br>folders |
| `main.delete_empty_title` | Deletar pastas que ficarem vazias após a organização | Delete folders left empty after organizing |
| `main.check_unused` | Verificar Arqv. | Check Unused |
| `main.check_unused_title` | Identifica mídias e composições fora da pasta de Output que não estão sendo usadas e move para 'Nunca Usadas' | Finds unused media and compositions outside Output and moves them to 'Nunca Usadas' |
| `main.rollback` | Desorganizar Projeto | Undo Organization |
| `main.rollback_title` | Desorganiza o projeto de volta como estava antes de apertar o botão de organizar | Restores the project back to how it was before organizing |
| `main.update_badge_title` | Clique para ver e instalar a nova versão | Click to view and install the new version |
| `main.settings_title` | Configurações | Settings |
| `main.status_preset_active` | Preset ativo: {name} | Active preset: {name} |
| `main.comp_word_plural_ae` | Composições | Compositions |
| `main.comp_word_plural_ppro` | Sequências | Sequences |
| `main.comp_word_lower_plural_ae` | composições | compositions |
| `main.comp_word_lower_plural_ppro` | sequências | sequences |
| `main.comp_word_singular_ae` | composição | composition |
| `main.comp_word_singular_ppro` | sequência | sequence |
| `main.status_organizing` | Organizando projeto... | Organizing project... |
| `main.status_creating_structure` | Criando estrutura de pastas... | Creating folder structure... |
| `main.status_organizing_media` | Organizando mídias... | Organizing media... |
| `main.status_checking_unused` | Verificando mídias e {comps} não usadas... | Checking unused media and {comps}... |
| `main.status_rollback_save` | Salvando projeto e revertendo organização... | Saving project and undoing organization... |
| `main.status_rollback` | Revertendo organização (Rollback)... | Undoing organization (Rollback)... |
| `main.err_exec_script` | Erro ao executar script no {host}. | Error running script in {host}. |
| `main.err_exec_check` | Erro ao executar verificação no {host}. | Error running check in {host}. |
| `main.err_exec_rollback` | Erro ao executar Rollback no {host}. | Error running Rollback in {host}. |
| `main.err_invalid_response` | Resposta inválida do {host}. | Invalid response from {host}. |
| `main.err_unknown` | Falha desconhecida. | Unknown failure. |
| `main.err_unknown_rollback` | Falha desconhecida no Rollback. | Unknown failure in Rollback. |
| `main.err_prefix` | Erro: {error} | Error: {error} |
| `main.warn_no_selection` | Nenhuma {comp} selecionada. | No {comp} selected. |
| `main.summary_media` | Mídias: {count} | Media: {count} |
| `main.summary_reduced` | Itens reduzidos: {count} | Reduced items: {count} |
| `main.summary_cleaned` | Pastas deletadas: {count} | Deleted folders: {count} |
| `main.summary_saved` | Projeto salvo | Project saved |
| `main.status_organized` | Projeto organizado! ({summary}) | Project organized! ({summary}) |
| `main.audio_esp_disabled` | Categorias de Áudio (ESP) desativada no preset: {total} áudio(s) sem pasta de papel (Dialogue/Music/SFX/Ambience/Others) | Audio Categories (ESP) disabled in preset: {total} audio(s) without role folder (Dialogue/Music/SFX/Ambience/Others) |
| `main.audio_summary` | Áudios: {total}{roles} | Audio: {total}{roles} |
| `main.audio_no_match` | — {count} sem pasta correspondente no preset (não movidos) | — {count} without matching preset folder (not moved) |
| `main.audio_leftovers` | {count} pasta(s) vazia(s) remanescente(s): {list} | {count} remaining empty folder(s): {list} |
| `main.structure_created_and_existing` | Estrutura pronta! ({created} criada(s), {existing} já existente(s)) | Structure ready! ({created} created, {existing} already existing) |
| `main.structure_created` | Estrutura criada! ({created} pasta(s)) | Structure created! ({created} folder(s)) |
| `main.structure_exists` | Estrutura já existe no projeto ({existing} pasta(s)). | Structure already exists in project ({existing} folder(s)). |
| `main.unused_none` | Nenhuma mídia ou {comp} não usada encontrada. | No unused media or {comp} found. |
| `main.unused_part_comps` | {comps} não usadas: {count} | unused {comps}: {count} |
| `main.unused_part_empty` | vazias: {count} | empty: {count} |
| `main.unused_part_media` | mídias: {count} | media: {count} |
| `main.unused_moved` | Movidos para 'Nunca Usadas': {count}{details} | Moved to 'Nunca Usadas': {count}{details} |
| `main.rollback_restored` | Itens restaurados: {count} | Restored items: {count} |
| `main.rollback_recreated` | Pastas recriadas: {count} | Recreated folders: {count} |
| `main.rollback_removed` | Pastas removidas: {count} | Removed folders: {count} |
| `main.rollback_done` | Rollback concluído! ({summary}) | Rollback complete! ({summary}) |

## Mensagens do Host (errorCode) & PresetManager

| chave | Português | English |
| --- | --- | --- |
| `host.NO_PROJECT` | Nenhum projeto aberto. | No open project. |
| `host.NO_SELECTION` | Nenhuma composição/sequência selecionada. | No composition/sequence selected. |
| `host.INVALID_PRESET` | Preset inválido: árvore de pastas ausente. | Invalid preset: folder tree missing. |
| `host.EMPTY_PRESET_TREE` | O preset selecionado não possui pastas configuradas. | The selected preset has no configured folders. |
| `host.EMPTY_PROJECT` | O projeto está vazio. | The project is empty. |
| `host.HOST_ENGINE_UNAVAILABLE` | Motor do {host} indisponível. | {host} engine unavailable. |
| `host.HOST_MODULE_UNAVAILABLE` | Módulo de Collect ({module}) indisponível. | Collect module ({module}) unavailable. |
| `host.TEMP_AEPX_MISSING` | Arquivo .aepx temporário não encontrado. | Temporary .aepx file not found. |
| `host.PRPROJ_PATH_MISSING` | Caminho final do projeto .prproj não informado. | Final .prproj project path not provided. |
| `host.PRPROJ_FILE_MISSING` | Arquivo .prproj coletado não encontrado: {path} | Collected .prproj file not found: {path} |
| `preset.default_protected_warning` | A árvore do preset '{name}' é protegida: apenas as opções e a regra 'Pasta de Origem' foram salvas. Use 'Salvar Novo' para gravar mudanças de estrutura. | The '{name}' preset tree is protected: only options and the 'Source Folder' rule were saved. Use 'Save As' to save structure changes. |
| `preset.disk_write_error` | Não foi possível gravar o preset em disco: {error} | Could not write preset to disk: {error} |
| `preset.cannot_delete_default` | O preset padrão de fábrica não pode ser excluído. | Factory default preset cannot be deleted. |
| `preset.fs_unavailable` | Sistema de arquivos indisponível. | File system unavailable. |
| `preset.invalid_json_tree` | Arquivo JSON inválido: propriedade 'tree' não encontrada. | Invalid JSON file: 'tree' property not found. |

## Modal de Rollback

| chave | Português | English |
| --- | --- | --- |
| `rollback.title` | Confirmar Rollback | Confirm Rollback |
| `rollback.text` | Deseja salvar o projeto antes de continuar? | Do you want to save the project before continuing? |
| `rollback.subtext` | O projeto será desorganizado, as pastas novas deletadas e os arquivos espalhados no projeto | The project will be disorganized, new folders deleted, and files scattered back in the project |
| `rollback.cancel` | Cancelar | Cancel |
| `rollback.continue_no_save` | Continuar sem Salvar | Continue Without Saving |
| `rollback.save_and_continue` | Salvar e Continuar | Save and Continue |

## Modal de Configurações & Atualizações

| chave | Português | English |
| --- | --- | --- |
| `settings.title` | Configurações | Settings |
| `settings.lang_label` | Idioma | Language |
| `settings.lang_auto` | Automático (App) | Automatic (App) |
| `settings.lang_pt` | Português (BR) | Português (BR) |
| `settings.lang_en` | English (US) | English (US) |
| `settings.update_idle` | Clique em verificar para checar novas versões. | Click check to look for new versions. |
| `settings.update_unconfigured` | Canal de atualizações será ativado quando o site for configurado. | Update channel will be enabled once the website is configured. |
| `settings.update_checking` | Verificando atualizações... | Checking for updates... |
| `settings.update_available` | Nova versão v{version} disponível! | New version v{version} available! |
| `settings.update_badge_new` | Nova v{version} | New v{version} |
| `settings.update_up_to_date` | Você já está na versão mais recente (v{version}). | You are already on the latest version (v{version}). |
| `settings.update_error` | Não foi possível verificar agora: {error} | Could not check right now: {error} |
| `settings.update_no_connection` | sem conexão. | no connection. |
| `settings.update_downloading_pct` | Baixando atualização... {pct}% | Downloading update... {pct}% |
| `settings.update_downloading` | Baixando atualização... | Downloading update... |
| `settings.update_verifying` | Verificando assinatura SHA-256... | Verifying SHA-256 signature... |
| `settings.update_extracting` | Preparando arquivos do pacote... | Preparing package files... |
| `settings.update_installing` | Instalando (confirme a permissão do sistema se solicitado)... | Installing (confirm system permission if prompted)... |
| `settings.update_installed` | v{version} instalada! Reinicie o {host} para aplicar. | v{version} installed! Restart {host} to apply. |
| `settings.update_install_error` | Erro ao instalar atualização. | Error installing update. |
| `settings.btn_install` | Baixar e instalar | Download & install |
| `settings.btn_check` | Verificar atualização | Check for updates |
| `settings.btn_website` | Acessar site | Visit website |
| `settings.btn_close` | Fechar | Close |
| `settings.btn_save` | Salvar | Save |
| `settings.copyright_notice` | © 2026 GUIMICSIK. Todos os direitos reservados. | © 2026 GUIMICSIK. All rights reserved. |
| `settings.credits` | Obrigado por usar o TidyFlow! | Thank you for using TidyFlow! |

## Collect Files

| chave | Português | English |
| --- | --- | --- |
| `collect.window_title` | Project Manager (Collect Files) | Project Manager (Collect Files) |
| `collect.targets_ae` | Composições | Compositions |
| `collect.targets_ppro` | Sequências | Sequences |
| `collect.target_comp` | composição | composition |
| `collect.target_seq` | sequência | sequence |
| `collect.select_all_title` | Marcar todas | Select all |
| `collect.select_none_title` | Desmarcar todas | Deselect all |
| `collect.expand_all_title` | Expandir todas as pastas | Expand all folders |
| `collect.collapse_all_title` | Recolher todas as pastas | Collapse all folders |
| `collect.expand_folder_title` | Expandir pasta | Expand folder |
| `collect.collapse_folder_title` | Recolher pasta | Collapse folder |
| `collect.folder_selected_title` | {name} ({selected}/{total} selecionadas) | {name} ({selected}/{total} selected) |
| `collect.empty_targets` | Nenhuma {target} encontrada no projeto. | No {target} found in project. |
| `collect.empty_targets_ae` | Nenhuma composição encontrada no projeto. | No composition found in project. |
| `collect.options_heading` | Opções | Options |
| `collect.exclude_unused` | Excluir mídias não usadas | Exclude unused clips |
| `collect.audio_conform` | Incluir arquivos de conformidade de áudio | Include audio conform files |
| `collect.preview_files` | Incluir arquivos de Preview | Include preview files |
| `collect.rename_clip_names` | Renomear mídias com o nome do clipe | Rename media files to match clip names |
| `collect.obey_proxy` | Obedecer configurações de proxy | Obey proxy settings |
| `collect.report_only` | Gerar apenas relatório | Generate report only |
| `collect.reveal_explorer` | Mostrar o projeto no Explorer ao terminar | Reveal project in Explorer when finished |
| `collect.open_collected` | Abrir o projeto ao terminar | Open project when finished |
| `collect.dest_heading` | Destino e Espaço em Disco | Destination and Disk Space |
| `collect.dest_placeholder` | Selecione a pasta de destino... | Select destination folder... |
| `collect.disk_available` | Espaço em disco disponível: | Available disk space: |
| `collect.original_size` | Tamanho do projeto original: | Original project size: |
| `collect.result_size` | Tamanho resultante (estimado): | Resulting size (estimated): |
| `collect.btn_calculate` | Calcular | Calculate |
| `collect.eta_calculating` | Tempo restante estimado: calculando... | Estimated time remaining: calculating... |
| `collect.eta_value` | Tempo restante estimado: {eta} | Estimated time remaining: {eta} |
| `collect.btn_comments` | Comentários... | Comments... |
| `collect.btn_cancel` | Cancelar | Cancel |
| `collect.btn_close` | Fechar | Close |
| `collect.btn_collect` | Collect | Collect |
| `collect.comments_title` | Comentários | Comments |
| `collect.comments_desc` | Os comentários são gravados no Report.txt do Collect. | Comments are saved to the Collect Report.txt. |
| `collect.btn_ok` | OK | OK |
| `collect.err_closing` | Fechando | Closing |
| `collect.err_no_cep` | Abra esta janela dentro do After Effects ou Premiere Pro. | Open this window inside After Effects or Premiere Pro. |
| `collect.err_invalid_host_res` | Resposta inválida do host: {res} | Invalid host response: {res} |
| `collect.warn_save_before` | Salve o projeto antes de coletar. | Save the project before collecting. |
| `collect.warn_no_target_selected` | Nenhuma {target} selecionada na lista acima. | No {target} selected in the list above. |
| `collect.warn_offline_items` | {count} item(ns) offline no projeto. | {count} offline item(s) in project. |
| `collect.warn_missing_files` | {count} arquivo(s) não encontrados no disco. | {count} file(s) not found on disk. |
| `collect.calculating` | Calculando... | Calculating... |
| `collect.unknown` | Desconhecido | Unknown |
| `collect.err_scan_failed` | Falha ao analisar o projeto. | Failed to scan project. |
| `collect.err_estimate_failed` | Falha ao calcular o tamanho: {error} | Failed to calculate size: {error} |
| `collect.dialog_title` | Salvar Pasta do Collect | Save Collect Folder |
| `collect.dialog_folder_type` | Pasta do Collect | Collect Folder |
| `collect.status_syncing` | Sincronizando seleção antes de coletar... | Syncing selection before collecting... |
| `collect.status_starting` | Iniciando coleta... | Starting collect... |
| `collect.status_report_saved` | Relatório salvo em: {path} | Report saved to: {path} |
| `collect.err_dest_not_empty` | A pasta de destino já existe e não está vazia. Escolha uma nova pasta. | Destination folder already exists and is not empty. Choose a new folder. |
| `collect.err_create_dest` | Falha ao criar pastas de destino: {error} | Failed to create destination folders: {error} |
| `collect.status_copying_previews` | Copiando arquivos de Preview de vídeo... | Copying video preview files... |
| `collect.status_copying_audio_conform` | Copiando arquivos de conformidade de áudio... | Copying audio conform files... |
| `collect.status_canceling` | Cancelando e limpando arquivos parciais... | Canceling and cleaning up partial files... |
| `collect.eta_canceled` | Coleta cancelada | Collect canceled |
| `collect.status_canceled_done` | Operação cancelada: os arquivos parciais copiados foram removidos. | Operation canceled: partial copied files were removed. |
| `collect.status_canceling_short` | Cancelando coleta... | Canceling collect... |
| `collect.status_copying_file` | Copiando: "{file}"{size}... | Copying: "{file}"{size}... |
| `collect.status_done` | Projeto e {count} arquivo(s) salvos em: {path} | Project and {count} file(s) saved to: {path} |
| `collect.eta_done` | Concluído | Completed |
| `collect.eta_finalizing` | Finalizando projeto... | Finalizing project... |
| `collect.eta_failed` | Falha na coleta | Collect failed |
| `collect.status_saving_orig` | Salvando projeto original... | Saving original project... |
| `collect.err_save_orig` | Falha ao salvar o projeto original: {error} | Failed to save original project: {error} |
| `collect.status_rewriting_prproj` | Atualizando referências de mídia e proxy no .prproj... | Updating media and proxy references in .prproj... |
| `collect.err_node_unavailable` | Módulos Node (fs/zlib) indisponíveis na janela CEP. | Node modules (fs/zlib) unavailable in CEP window. |
| `collect.err_rewrite_prproj` | Falha ao reescrever caminhos no .prproj: {error} | Failed to rewrite paths in .prproj: {error} |
| `collect.status_open_and_reduce` | Abrindo cópia coletada e reduzindo projeto... | Opening collected copy and reducing project... |
| `collect.status_reduce_and_restore` | Reduzindo projeto coletado e restaurando projeto atual... | Reducing collected project and restoring current project... |
| `collect.status_opening_collected` | Abrindo projeto coletado... | Opening collected project... |
| `collect.err_finalize_ppro` | Falha ao finalizar projeto no Premiere Pro: {error} | Failed to finalize project in Premiere Pro: {error} |
| `collect.status_saving_aepx` | Gravando cópia .aepx... | Saving .aepx copy... |
| `collect.err_save_aepx` | Falha ao salvar cópia .aepx: {error} | Failed to save .aepx copy: {error} |
| `collect.status_rewriting_aepx` | Reescrevendo caminhos no projeto XML... | Rewriting paths in project XML... |
| `collect.err_rewrite_aepx` | Falha ao reescrever caminhos no .aepx: {error} | Failed to rewrite paths in .aepx: {error} |
| `collect.status_finalizing_ae` | Finalizando projeto no After Effects... | Finalizing project in After Effects... |
| `collect.err_finalize_host` | Falha ao finalizar projeto no host: {error} | Failed to finalize project in host: {error} |
| `collect.err_generic` | Erro na coleta: {error} | Collect error: {error} |
| `collect.eta_unit_calculating` | calculando... | calculating... |
| `collect.eta_unit_lt1s` | menos de 1 segundo | less than 1 second |
| `collect.eta_unit_1s` | 1 segundo | 1 second |
| `collect.eta_unit_ns` | {s} segundos | {s} seconds |
| `collect.eta_unit_1m` | 1 minuto | 1 minute |
| `collect.eta_unit_nm` | {m} minutos | {m} minutes |
| `collect.eta_unit_m_s` | {m} min e {s} s | {m} min {s} s |
| `collect.eta_unit_h_m` | {h} h e {m} min | {h} h {m} min |

## Relatório Collect (Report.txt)

| chave | Português | English |
| --- | --- | --- |
| `report.title` | TIDYFLOW - RELATÓRIO DE COLLECT DE PROJETO | TIDYFLOW - PROJECT COLLECT REPORT |
| `report.date` | Data da Coleta: | Collect Date: |
| `report.host` | Aplicativo Host: | Host Application: |
| `report.source` | Projeto de Origem: | Source Project: |
| `report.dest` | Destino do Collect: | Collect Destination: |
| `report.mode` | Modo de Coleta: | Collect Mode: |
| `report.mode_used` | Clipes Usados | Used Clips |
| `report.mode_all` | Tudo | All |
| `report.mode_report_only` | (Apenas Relatório) | (Report Only) |
| `report.mode_reduced` | (Reduzir Projeto: Sim) | (Reduce Project: Yes) |
| `report.sec_summary` | 1. RESUMO GERAL | 1. GENERAL SUMMARY |
| `report.collected_files` | Arquivos Coletados: | Collected Files: |
| `report.files_unit` | {count} arquivo(s) | {count} file(s) |
| `report.total_size` | Tamanho Total: | Total Size: |
| `report.offline_media` | Mídias Offline: | Offline Media: |
| `report.collected_proxies` | Proxies Coletados: | Collected Proxies: |
| `report.sec_fonts` | 2. FONTES TIPOGRÁFICAS UTILIZADAS | 2. FONTS USED |
| `report.no_fonts` | (Nenhuma fonte tipográfica externa detectada) | (No external fonts detected) |
| `report.sec_effects` | 3. EFEITOS E PLUGINS UTILIZADOS | 3. EFFECTS AND PLUGINS USED |
| `report.no_effects` | (Nenhum efeito utilizado) | (No effects used) |
| `report.sec_inventory` | 4. INVENTÁRIO DE ARQUIVOS COLETADOS | 4. COLLECTED FILES INVENTORY |
| `report.no_files` | (Nenhum arquivo copiado) | (No files copied) |
| `report.sec_comments` | 5. COMENTÁRIOS | 5. COMMENTS |
| `report.sec_warnings` | 6. AVISOS | 6. WARNINGS |
| `report.warn_fonts` | - Fontes são listadas apenas como referência e não são copiadas para a pasta. | - Fonts are listed for reference only and are not copied to the folder. |
| `report.warn_external` | - Texturas externas de plugins 3D, LUTs em efeitos e arquivos linkados por expressão não são cobertos. | - External 3D plugin textures, effect LUTs, and expression-linked files are not covered. |

## Preset Builder

| chave | Português | English |
| --- | --- | --- |
| `editor.window_title_ae` | TidyFlow — Preset Builder | TidyFlow — Preset Builder |
| `editor.window_title_ppro` | TidyFlow — Preset Builder (Premiere Pro) | TidyFlow — Preset Builder (Premiere Pro) |
| `editor.preset_label` | Preset: | Preset: |
| `editor.btn_rename_title` | Renomear este preset | Rename this preset |
| `editor.btn_delete_title` | Excluir este preset de usuário | Delete this user preset |
| `editor.badge_builtin` | Padrão | Default |
| `editor.badge_unsaved` | Não salvo* | Unsaved* |
| `editor.btn_save_as_title` | Salvar estrutura como um novo Preset | Save structure as a new Preset |
| `editor.btn_reset_title` | Restaurar o preset padrão de fábrica | Restore factory default preset |
| `editor.btn_import_title` | Importar arquivo .json de preset | Import preset .json file |
| `editor.btn_export_title` | Exportar preset atual para .json | Export current preset to .json |
| `editor.btn_open_folder_title` | Abrir pasta de Presets no Explorer/Finder | Open Presets folder in Explorer/Finder |
| `editor.toolbar_title_ae` | Estrutura da Árvore de Pastas • Clique nas regras para filtrar | Folder Tree Structure • Click rules to filter |
| `editor.toolbar_title_ppro` | Estrutura da Árvore de Pastas (Clique na cor para Label PPro • Clique nas regras para filtrar) | Folder Tree Structure (Click color for PPro Label • Click rules to filter) |
| `editor.btn_add_folder` | + Add pasta | + Add folder |
| `editor.numbering_label` | Numeração Sequencial | Sequential Numbering |
| `editor.numbering_title` | Adiciona automaticamente 01_, 02_, 03_ nas pastas da árvore que possuírem arquivos, pulando categorias vazias | Automatically adds 01_, 02_, 03_ prefixes to folders with files, skipping empty categories |
| `editor.source_mode_both` | Origem: Ambos | Source: Both |
| `editor.source_mode_project` | Origem: Projeto | Source: Project |
| `editor.source_mode_disk` | Origem: Disco | Source: Disk |
| `editor.source_mode_off` | Pasta de origem | Source Folder |
| `editor.source_mode_modal_off` | Pasta de Origem: Off | Source Folder: Off |
| `editor.source_mode_partial` | Origem: Parcial | Source: Partial |
| `editor.source_opt_both` | Ambos (Projeto + Disco) | Both (Project + Disk) |
| `editor.source_opt_project` | Só Pastas do Projeto | Project Folders Only |
| `editor.source_opt_disk` | Só Pasta do Disco | Disk Folder Only |
| `editor.source_arrow_title` | Escolher modo de Pasta de Origem (Ambos / Só Projeto / Só Disco) | Choose Source Folder mode (Both / Project Only / Disk Only) |
| `editor.source_tip_both` | Modo Ambos: prioriza a pasta manual criada no projeto (AE/Premiere) e usa a pasta física do disco como fallback. Clique para mudar para 'Só Projeto'. | Both mode: prioritizes manual folders created in project (AE/Premiere) and falls back to physical disk folder. Click to switch to 'Project Only'. |
| `editor.source_tip_project` | Modo Projeto: cria subpasta apenas para itens dentro de pastas manuais criadas no projeto (ignora pasta do disco). Clique para mudar para 'Só Disco'. | Project mode: creates subfolder only for items inside manual project folders (ignores disk folder). Click to switch to 'Disk Only'. |
| `editor.source_tip_disk` | Modo Disco: cria subpasta apenas com o nome da pasta física no disco (Windows/Mac). Clique para desligar. | Disk mode: creates subfolder using physical disk folder name only. Click to turn off. |
| `editor.source_tip_off` | Desligado: não cria subpastas de origem. Clique para ativar 'Ambos (Projeto + Disco)'. | Off: does not create source subfolders. Click to enable 'Both (Project + Disk)'. |
| `editor.source_tip_partial` | Parcial: {summary}. Clique no botão para desligar ou na seta ▾ para escolher o modo de todas. | Partial: {summary}. Click button to turn off or arrow ▾ to set mode for all. |
| `editor.audio_cat_label` | Categorias de Áudio (ESP) | Audio Categories (ESP) |
| `editor.audio_num_label` | Numerar ESP | Number ESP |
| `editor.esp_ppro_only_title` | Disponível apenas no Premiere Pro (Essential Sound) | Available only in Premiere Pro (Essential Sound) |
| `editor.btn_close` | Fechar | Close |
| `editor.btn_save` | Salvar | Save |
| `editor.btn_save_title` | Salvar alterações no preset atual | Save changes to current preset |
| `editor.btn_clear_tags` | Limpar tags | Clear tags |
| `editor.btn_clear` | Limpar | Clear |
| `editor.rules_sec1` | 1. Formatos | 1. Formats |
| `editor.rules_sec2` | 2. Subpastas e Comportamento | 2. Subfolders & Behavior |
| `editor.rules_sec3` | 3. Filtro por Nomenclatura | 3. Name Filter |
| `editor.type_main_comp_ae` | Composição Principal | Main Composition |
| `editor.type_main_comp_ppro` | Sequência Principal | Main Sequence |
| `editor.type_main_comp_ppro_tip` | Sequências finais de edição que não estão inseridas dentro de nenhuma outra sequência. | Final edit sequences not nested inside any other sequence. |
| `editor.type_precomps_ae` | Pré-Composições | Pre-Compositions |
| `editor.type_precomps_ppro` | Sequências Aninhadas | Nested Sequences |
| `editor.type_precomps_ppro_tip` | Sequências secundárias ou multicâmera usadas dentro de outras sequências. | Secondary or multicam sequences used inside other sequences. |
| `editor.type_still` | Imagens Estáticas | Still Images |
| `editor.type_still_ppro_tip` | Fotos, artes, ilustrações e logotipos estáticos (.png, .jpg, .jfif, .psd, .ai, .svg, .dng...). | Photos, artwork, illustrations and static logos (.png, .jpg, .jfif, .psd, .ai, .svg, .dng...). |
| `editor.type_videos` | Vídeos / Footages | Videos / Footages |
| `editor.type_videos_ppro_tip` | Gravações de câmera, clipes renderizados e sequências de imagem (.mp4, .mov, .prores, .mxf, .braw, .r3d...). | Camera footage, rendered clips and image sequences (.mp4, .mov, .prores, .mxf, .braw, .r3d...). |
| `editor.type_audios` | Áudios | Audio |
| `editor.type_audios_ppro_tip` | Músicas, locuções e efeitos sonoros sem vídeo (.wav, .mp3, .aac, .m4a, .aif, .flac, .asnd, .ac3...). | Music, voiceovers and sound effects without video (.wav, .mp3, .aac, .m4a, .aif, .flac, .asnd, .ac3...). |
| `editor.type_data_ae` | Dados e 3D | Data & 3D |
| `editor.type_data_ppro` | Dados, MOGRT e Legendas | Data, MOGRT & Captions |
| `editor.type_data_ppro_tip` | Templates gráficos, legendas, tabelas e projetos importados (.mogrt, .srt, .vtt, .xml, .json, .prproj...). | Motion graphics templates, captions, spreadsheets and imported projects (.mogrt, .srt, .vtt, .xml, .json, .prproj...). |
| `editor.type_solids_ae` | Sólidos | Solids |
| `editor.type_solids_ppro` | Itens Sintéticos | Synthetic Items |
| `editor.type_solids_ppro_tip` | Elementos gerados internamente no Premiere, como Color Matte, Adjustment Layer e Black Video. | Internally generated Premiere items such as Color Matte, Adjustment Layer and Black Video. |
| `editor.ext_box_title` | Digite formatos específicos e aperte Espaço para criar a tag | Type specific formats and press Space to create tag |
| `editor.ext_placeholder` | Avulsa: exr, webp... | Custom: exr, webp... |
| `editor.rule_group_ext` | Subpastas por Extensão | Subfolders by Extension |
| `editor.rule_group_main_ae` | Agrupar por Comp Principal | Group by Main Comp |
| `editor.rule_group_main_ppro` | Agrupar por Seq. Principal | Group by Main Seq. |
| `editor.rule_group_main_ppro_tip` | Separa as sequências aninhadas em subpastas com o nome da sequência principal onde são usadas. | Separates nested sequences into subfolders named after the main sequence that uses them. |
| `editor.rule_psd_bundles` | Isolar PSD / AI | Isolate PSD / AI |
| `editor.rule_catch_others` | Pasta OTHERS (Fallback) | OTHERS Folder (Fallback) |
| `editor.name_filter_placeholder` | Digite uma palavra do nome e aperte Enter | Type a word in the name and press Enter |
| `editor.btn_add_name_tag` | [+] Adicionar | [+] Add |
| `editor.name_filter_empty` | Nenhuma palavra filtrada. | No filtered words. |
| `editor.btn_cancel` | Cancelar | Cancel |
| `editor.btn_apply_rules` | Aplicar Regras na Pasta | Apply Folder Rules |
| `editor.save_as_title` | Salvar Como Novo Preset | Save As New Preset |
| `editor.save_as_instruction` | Digite o nome do novo perfil (ex: Motion Design, VFX Pipeline): | Enter the name of the new profile (e.g., Motion Design, VFX Pipeline): |
| `editor.rename_title` | Renomear Preset | Rename Preset |
| `editor.rename_instruction` | Digite o novo nome para o preset '{name}': | Enter the new name for preset '{name}': |
| `editor.btn_rename` | Renomear | Rename |
| `editor.confirm_title` | Confirmar Ação | Confirm Action |
| `editor.btn_confirm` | Confirmar | Confirm |
| `editor.unsaved_title` | Alterações Não Salvas | Unsaved Changes |
| `editor.unsaved_question` | Deseja salvar o preset antes de fechar? | Do you want to save the preset before closing? |
| `editor.unsaved_desc` | O preset possui alterações que ainda não foram salvas e serão perdidas. | The preset has unsaved changes that will be lost. |
| `editor.btn_discard_close` | Fechar sem Salvar | Close Without Saving |
| `editor.btn_save_close` | Salvar e Fechar | Save and Close |
| `editor.pill_main_comp_ae` | Comp Principal | Main Comp |
| `editor.pill_main_comp_ppro` | Seq. Principal | Main Seq. |
| `editor.pill_precomps_ae` | Pre-Comps | Pre-Comps |
| `editor.pill_precomps_ppro` | Nested Seqs | Nested Seqs |
| `editor.pill_images` | Images | Images |
| `editor.pill_footages` | Footages | Footages |
| `editor.pill_audios` | Audios | Audios |
| `editor.pill_solids_ae` | Solids | Solids |
| `editor.pill_solids_ppro` | Sintéticos/Solids | Synthetics/Solids |
| `editor.pill_data_ae` | Data/3D | Data/3D |
| `editor.pill_data_ppro` | Data/MOGRT | Data/MOGRT |
| `editor.pill_group_main` | Agrupar por MainComp | Group by MainComp |
| `editor.pill_psd_bundles` | Bundles PSD/AI | PSD/AI Bundles |
| `editor.pill_subfolders_ext` | Subpastas: EXT | Subfolders: EXT |
| `editor.pill_source_folder` | Pasta Origem | Source Folder |
| `editor.pill_fallback_others` | Fallback: OTHERS | Fallback: OTHERS |
| `editor.pill_regex_prefix` | Regex: | Regex: |
| `editor.pill_name_prefix` | Nome: | Name: |
| `editor.drag_title` | Clique e arraste para reordenar ou mover esta pasta | Click and drag to reorder or move this folder |
| `editor.err_move_descendant` | Não é possível mover uma pasta para dentro de suas próprias subpastas. | Cannot move a folder inside its own subfolders. |
| `editor.status_moved_inside` | Pasta '{src}' movida para dentro de '{dest}'. | Folder '{src}' moved inside '{dest}'. |
| `editor.status_moved_before` | Pasta '{src}' reposicionada antes de '{dest}'. | Folder '{src}' moved before '{dest}'. |
| `editor.status_moved_after` | Pasta '{src}' reposicionada depois de '{dest}'. | Folder '{src}' moved after '{dest}'. |
| `editor.status_moved_root` | Pasta movida para o nível raiz. | Folder moved to root level. |
| `editor.expand_subfolders` | Expandir subpastas | Expand subfolders |
| `editor.collapse_subfolders` | Recolher subpastas | Collapse subfolders |
| `editor.color_title` | Cor no {host}: {color} | Color in {host}: {color} |
| `editor.prefix_on_title` | Numeração: ATIVADA para esta pasta ({prefix}). Clique para desativar a numeração desta pasta. | Numbering: ON for this folder ({prefix}). Click to disable numbering for this folder. |
| `editor.prefix_off_title` | Numeração: DESATIVADA para esta pasta (nome puro, sem prefixo). Clique para ativar a numeração. | Numbering: OFF for this folder (plain name, no prefix). Click to enable numbering. |
| `editor.folder_name_placeholder` | Nome da pasta | Folder name |
| `editor.rules_btn_title` | Clique para configurar tipos de arquivo, extensões e filtros desta pasta | Click to configure file types, extensions and filters for this folder |
| `editor.rules_empty_container` | Pasta contêiner (clique p/ adicionar regras) | Container folder (click to add rules) |
| `editor.rules_empty_leaf` | Sem regras (clique p/ configurar filtros) | No rules (click to configure filters) |
| `editor.move_up_title` | Mover pasta para cima | Move folder up |
| `editor.move_down_title` | Mover pasta para baixo | Move folder down |
| `editor.add_child_title` | Adicionar subpasta filha dentro de '{name}' | Add child subfolder inside '{name}' |
| `editor.default_subfolder_name` | Subpasta | Subfolder |
| `editor.default_new_folder_name` | Nova Pasta | New Folder |
| `editor.status_child_added` | Subpasta adicionada dentro de '{name}'. | Subfolder added inside '{name}'. |
| `editor.remove_folder_title` | Remover pasta '{name}' | Remove folder '{name}' |
| `editor.confirm_remove_with_children` | Deseja remover a pasta '{name}' e suas {count} subpasta(s)? | Remove folder '{name}' and its {count} subfolder(s)? |
| `editor.confirm_remove_single` | Deseja remover a pasta '{name}' da estrutura? | Remove folder '{name}' from structure? |
| `editor.confirm_remove_title` | Remover Pasta | Remove Folder |
| `editor.status_folder_removed` | Pasta '{name}' removida. | Folder '{name}' removed. |
| `editor.remove_ext_title` | Remover formato '.{ext}' | Remove '.{ext}' format |
| `editor.remove_name_tag_title` | Remover palavra '{word}' | Remove word '{word}' |
| `editor.rules_modal_title` | Regras e Filtros — Pasta: {name} | Rules & Filters — Folder: {name} |
| `editor.status_rules_applied` | Regras aplicadas à pasta '{name}'. | Rules applied to folder '{name}'. |
| `editor.status_save_error` | Erro ao salvar: {error} | Error saving: {error} |
| `editor.status_invalid_preset_name` | Digite um nome válido para o preset. | Enter a valid preset name. |
| `editor.status_reserved_default_name` | Escolha um nome diferente do preset padrão de fábrica. | Choose a name different from the factory default preset. |
| `editor.confirm_overwrite_title` | Sobrescrever preset | Overwrite preset |
| `editor.confirm_overwrite_rename` | Já existe um preset chamado '{newName}'. Deseja substituí-lo ao renomear '{oldName}'? | A preset named '{newName}' already exists. Replace it when renaming '{oldName}'? |
| `editor.confirm_overwrite_save_as` | Já existe um preset chamado '{newName}'. Deseja substituí-lo pelo conteúdo atual do editor? | A preset named '{newName}' already exists. Replace it with current editor content? |
| `editor.confirm_overwrite_import` | Já existe um preset chamado '{name}'. Deseja sobrescrevê-lo com o arquivo importado? | A preset named '{name}' already exists. Overwrite it with the imported file? |
| `editor.status_renamed` | Preset renomeado para '{name}'. | Preset renamed to '{name}'. |
| `editor.status_saved_as` | Novo preset '{name}' salvo com sucesso! | New preset '{name}' saved successfully! |
| `editor.status_loaded` | Preset '{name}' carregado. | Preset '{name}' loaded. |
| `editor.confirm_unsaved_title` | Alterações não salvas | Unsaved changes |
| `editor.confirm_unsaved_switch` | O preset '{name}' tem alterações não salvas. Trocar de preset descarta essas alterações. Continuar? | Preset '{name}' has unsaved changes. Switching presets will discard these changes. Continue? |
| `editor.status_numbering_updated` | Numeração atualizada. Use Salvar para gravar no preset. | Numbering updated. Click Save to write to preset. |
| `editor.status_source_saved` | Pasta de origem ({mode}) aplicada e salva no preset! | Source folder ({mode}) applied and saved to preset! |
| `editor.status_source_updated` | Pasta de origem atualizada ({mode}). Use Salvar para gravar no preset. | Source folder updated ({mode}). Click Save to write to preset. |
| `editor.status_audio_cat_updated` | Categorização de áudio atualizada. Use Salvar para gravar no preset. | Audio categorization updated. Click Save to write to preset. |
| `editor.status_audio_num_updated` | Numeração das subpastas ESP atualizada. Use Salvar para gravar no preset. | ESP subfolder numbering updated. Click Save to write to preset. |
| `editor.status_root_added` | Nova pasta raiz adicionada. | New root folder added. |
| `editor.status_saved` | Preset '{name}' salvo em disco! | Preset '{name}' saved to disk! |
| `editor.confirm_reset_title` | Restaurar Padrão de Fábrica | Restore Factory Default |
| `editor.confirm_reset_msg` | Deseja restaurar e carregar o preset '[Default]' original de fábrica? | Restore and load the original factory '[Default]' preset? |
| `editor.status_reset_done` | Preset padrão de fábrica restaurado. | Factory default preset restored. |
| `editor.confirm_delete_title` | Excluir Preset | Delete Preset |
| `editor.confirm_delete_msg` | Tem certeza que deseja excluir permanentemente o preset '{name}'? | Are you sure you want to permanently delete preset '{name}'? |
| `editor.status_deleted` | Preset '{name}' excluído. | Preset '{name}' deleted. |
| `editor.status_delete_error` | Erro ao excluir: {error} | Error deleting: {error} |
| `editor.dialog_export_title` | Exportar Preset JSON | Export Preset JSON |
| `editor.dialog_import_title` | Importar Preset JSON | Import Preset JSON |
| `editor.dialog_json_filter` | Arquivo JSON (*.json) | JSON File (*.json) |
| `editor.status_exported_to` | Preset exportado para: {path} | Preset exported to: {path} |
| `editor.status_export_error` | Falha ao exportar: {error} | Failed to export: {error} |
| `editor.status_exported` | Preset exportado com sucesso. | Preset exported successfully. |
| `editor.status_imported` | Preset '{name}' importado com sucesso! | Preset '{name}' imported successfully! |
| `editor.status_import_error` | Erro ao importar JSON: {error} | Error importing JSON: {error} |
| `editor.status_folder_opened` | Pasta de presets aberta no sistema. | Presets folder opened in system. |
| `editor.status_folder_path` | Pasta: {path} | Folder: {path} |
| `editor.status_folder_open_error` | Não foi possível abrir a pasta de presets. | Could not open presets folder. |
| `editor.status_other_panel_changed` | Outro painel alterou o preset ativo. Salve ou descarte suas alterações para sincronizar. | Another panel changed the active preset. Save or discard your changes to sync. |

