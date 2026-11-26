import heroStudioImage from '../assets/images/hero_studio_colorful_1795701500000.jpg';
import contactStudioImage from '../assets/images/contact_studio_horizon_1795626827264.jpg';
import aboutStudioImage from '../assets/images/about_studio_colorful_1795701500000.jpg';

/**
 * Configurações editáveis do editor.
 * Atualize aqui nome/marca, WhatsApp, biografia e imagens.
 */
export const EDITOR_PROFILE = {
  brandName: 'PRO-CLIP POST PRODUCTION',
  roleLabel: 'Editor Audiovisual · Cultura Pop & Entretenimento',
  heroImageUrl: heroStudioImage,
  contactImageUrl: contactStudioImage,
  aboutImageUrl: aboutStudioImage,

  // WhatsApp direto do Tiago Lima: (12) 98805-3386
  whatsappNumber: '5512988053386',
  whatsappDisplay: '(12) 98805-3386',
  whatsappMessage:
    'Olá Tiago! Vi seu portfólio da PRO-CLIP POST PRODUCTION e gostaria de conversar sobre edição de vídeos.',

  // Texto editável da seção "Sobre o Editor"
  aboutEyebrow: 'OLÁ, SOU',
  editorName: 'TIAGO EDITOR',
  aboutHeadline: 'POR TRÁS DE CADA EDIÇÃO, UMA HISTÓRIA.',
  aboutParagraphs: [
    'Sou editor de vídeo especializado em pós-produção cinematográfica. Transformo conteúdos sobre cultura nerd, cinema, séries, games, animes e cultura pop em narrativas dinâmicas que capturam a atenção e despertam o interesse do público desde os primeiros segundos.',
    'Meu trabalho une ritmo ágil, storytelling visual, design de som e motion graphics para dar vida a histórias, curiosidades, análises e conteúdos do universo geek. Cada edição é pensada estrategicamente para valorizar o roteiro, potencializar emoções e construir uma identidade visual própria para cada criador ou projeto.',
    'Ao longo da minha trajetória, já ajudei canais a saírem do zero e alcançarem centenas de milhares de inscritos e milhões de visualizações. Minha experiência em edição vai além dos cortes: busco criar experiências visuais que conectam conteúdo e audiência.',
    'Atendo projetos de todo o Brasil, com trabalho 100% online e edição focada em retenção para YouTube Shorts, Reels e TikTok.',
  ],
};

export function getWhatsAppUrl(): string {
  const digits = EDITOR_PROFILE.whatsappNumber.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(EDITOR_PROFILE.whatsappMessage);
  return `https://wa.me/${digits}?text=${encodedMessage}`;
}
