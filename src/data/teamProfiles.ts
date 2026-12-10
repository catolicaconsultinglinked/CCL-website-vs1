export type MemberSlug = 'president';

export type MemberProfile = {
  slug: MemberSlug;
  enabled: boolean;
  name: string;
  roleEn: string;
  rolePt: string;
  departmentEn: string;
  departmentPt: string;
  photo: string;
  photoClassName?: string;
  linkedinUrl: string;
  bioEn: string;
  bioPt: string;
  focusAreasEn: string[];
  focusAreasPt: string[];
};

/**
 * Dedicated member profiles registry.
 * To enable a profile page for another team member later, add their slug to MemberSlug,
 * add their entry below with `enabled: true`, and wire their card on the Team page to `/?member=<slug>`.
 */
export const MEMBER_PROFILES: Record<MemberSlug, MemberProfile> = {
  president: {
    slug: 'president',
    enabled: true,
    name: 'João Fialho Henriques',
    roleEn: 'President',
    rolePt: 'Presidente',
    departmentEn: 'Executive Board · Católica Consulting Linked',
    departmentPt: 'Presidência · Católica Consulting Linked',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/image_f15cefad.png`,
    photoClassName: 'object-[50%_18%] scale-[1.28] origin-[50%_18%]',
    linkedinUrl: 'https://www.linkedin.com/in/jo%C3%A3o-fialho-henriques/',
    bioEn:
      'As President of Católica Consulting Linked (CCL), João leads the Junior Enterprise at Católica Lisbon School of Business & Economics, aligning strategic direction, institutional partnerships, and consulting delivery across the organization.',
    bioPt:
      'Enquanto Presidente da Católica Consulting Linked (CCL), o João lidera a Júnior Empresa da Católica Lisbon School of Business & Economics, alinhando a direção estratégica, as parcerias institucionais e a entrega de projetos de consultoria em toda a organização.',
    focusAreasEn: [
      'Overall strategic vision and governance of Católica Consulting Linked',
      'Institutional representation with Católica Lisbon, partners, and the Junior Enterprise network',
      'Coordination of the Executive Board and department leadership',
    ],
    focusAreasPt: [
      'Visão estratégica global e governação da Católica Consulting Linked',
      'Representação institucional junto da Católica Lisbon, parceiros e rede de Júnior Empresas',
      'Coordenação da Direção Executiva e das lideranças de departamento',
    ],
  },
};

export function getEnabledMemberProfile(slug: string | null): MemberProfile | null {
  if (!slug) return null;
  const normalized = slug.trim().toLowerCase() as MemberSlug;
  const profile = MEMBER_PROFILES[normalized];
  return profile && profile.enabled ? profile : null;
}
