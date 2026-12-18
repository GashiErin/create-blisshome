export const phone = '+383 48 805 807'
export const secondaryPhone = '+383 44 805 807'
export const tel = value => 'tel:' + value.replaceAll(' ', '')
export const whatsapp = message => 'https://wa.me/38348805807?text=' + encodeURIComponent(message)
export const directions = 'https://www.google.com/maps/search/?api=1&query=Bliss+Home+Furniture+Nazmi+Zhegrova+Stanofc+Kosovo'
export const facebook = 'https://www.facebook.com/blisshome.ks/'
export const instagram = 'https://www.instagram.com/blisshome.ks/'
export const image = id => '/images/' + id + '.webp'
export const counter = value => String(value).padStart(2, '0')

export function catalog(t) {
  const categories = {
    doors: t('Dyer të brendshme', 'Interior doors'),
    kitchens: t('Kuzhina', 'Kitchens'),
    bedrooms: t('Dhoma gjumi', 'Bedrooms'),
    wardrobes: t('Ormanë', 'Wardrobes'),
    seating: t('Garnitura', 'Sofa sets'),
    halls: t('Paradhoma', 'Hallways')
  }

  // The first finish always uses the photographed product.
  const doorColors = [
    ['white', '#efe8df', t('E bardhë', 'White')],
    ['olive', '#5d6144', t('Ulliri', 'Olive')],
    ['sand', '#dbc5a4', t('Rërë', 'Sand')],
    ['taupe', '#aaa39b', t('Gri e ngrohtë', 'Warm grey')],
    ['caramel', '#a06740', t('Karamel', 'Caramel')],
    ['charcoal', '#383b3b', t('Antracit', 'Charcoal')]
  ]
  const kitchenColors = [
    ['porcelain', '#efeae3', t('Porcelan', 'Porcelain')],
    ['greige', '#aa9782', t('Bezhe', 'Beige')],
    ['sage', '#7a8168', t('Sherbelë', 'Sage')],
    ['mocha', '#72513f', t('Kafe moka', 'Mocha')],
    ['ink', '#40403e', t('Antracit', 'Charcoal')]
  ]
  const flatKitchenColors = [['', '#e6ddcf', t('Krem', 'Cream')], ...kitchenColors.slice(1)]
  const upholstery = [
    ['taupe', '#ae9380', t('Bezhe e ngrohtë', 'Warm beige')],
    ['caramel', '#c49c72', t('Karamel', 'Caramel')],
    ['olive', '#686747', t('Ulliri', 'Olive')],
    ['terracotta', '#ae6954', t('Terrakotë', 'Terracotta')],
    ['graphite', '#514c4a', t('Grafit', 'Graphite')]
  ]
  const classic = [
    ['slate', '#6b6971', t('Gri', 'Grey')],
    ...upholstery.slice(1, 4),
    ['linen', '#b8a792', t('Liri', 'Linen')]
  ]
  const wardrobeColors = [
    ['ivory', '#d9cfc6', t('Fildish', 'Ivory')],
    ...upholstery.slice(1)
  ]

  function item(id, category, title, description, colors = [], photos = []) {
    const finishes = colors.map(([key, hex, name]) => ({ key, hex, name, src: key ? id + '-' + key : id }))
    const mainViews = finishes.length ? finishes.map(f => f.src) : [id]
    return {
      id, category, title, description, finishes,
      photos: [...mainViews, ...photos],
      angles: photos.length ? [0, ...photos.map((_, i) => mainViews.length + i)] : [],
      label: categories[category]
    }
  }

  const items = [
    item('door', 'doors', t('Derë me dy panele', 'Two-panel door'),
      t('Dy panele të kornizuara dhe një dorezë e zezë me vija të drejta. Korniza merr të njëjtën ngjyrë si dera.',
        'Two recessed panels and a straight black handle. The surround matches the finish of the door.'), doorColors),
    item('kitchen', 'kitchens', t('Kuzhinë me korniza', 'Framed kitchen'),
      t('Kuzhinë në formë L me pajisje të integruara. Dritat nën dollapë ndriçojnë sipërfaqen e punës përgjatë të dy mureve.',
        'An L-shaped kitchen with integrated appliances. Under-cabinet lighting follows the worktop along both walls.'), kitchenColors),
    item('bedroom', 'bedrooms', t('Dhomë me ndriçim të fshehtë', 'Backlit bedroom'),
      t('Krevati me kokë të veshur me pëlhurë vendoset mes dy komodinave. Ndriçimi i fshehtë nxjerr në pah panelin pas krevatit.',
        'An upholstered headboard sits between two matching bedside tables. Concealed lights outline the wall panel behind the bed.'), upholstery),
    item('walnut', 'wardrobes', t('Orman me xham të errët', 'Smoked-glass wardrobe'),
      t('Dyert prej xhami me profile të zeza hapen mbi rafte, sirtarë dhe varëse të ndriçuara nga brenda.',
        'Black-framed glass doors open onto shelves, drawers and hanging rails with integrated lighting.'),
      [], ['walnut-open', 'walnut-side', 'walnut-wide']),
    item('olive', 'doors', t('Dyer në ngjyrë ulliri', 'Olive doors'),
      t('Dyer në ngjyrë ulliri me doreza të zeza. Në këtë projekt, ngjyra e thellë e dyerve thekson tonet e ngrohta të travertinit.',
        'Olive doors with black handles, set against warm travertine walls in this interior.')),
    item('stone', 'kitchens', t('Kuzhinë me banak këndor', 'Peninsula kitchen'),
      t('Banaku kthehet drejt dhomës dhe krijon një vend të dytë për përgatitjen e ushqimit. Fasadat e rrafshëta mbajnë të njëjtin ritëm në të dy muret.',
        'A return counter creates a second prep area facing the room. Flat cabinet fronts continue along both walls.'), flatKitchenColors, ['stone-side', 'stone-detail']),
    item('wardrobe', 'wardrobes', t('Orman nga muri në mur', 'Fitted wardrobe'),
      t('Dyert e gjata dhe dorezat e holla krijojnë një sipërfaqe të rregullt përgjatë të gjithë murit.',
        'Full-height doors and slim handles form a continuous wall of storage.'), wardrobeColors),
    item('hall', 'halls', t('Paradhomë me panele druri', 'Slatted hallway unit'),
      t('Një komodinë e varur me sirtarë dhe panele vertikale druri e mban dyshemenë të lirë në hyrje.',
        'A floating drawer unit and vertical wood slats keep the entrance floor clear.')),
    item('ig-2', 'doors', t('Derë me vija të holla', 'Fine groove door'),
      t('Vija horizontale të holla ndajnë sipërfaqen e derës. Doreza ka një bazë të rrumbullakët.',
        'Fine horizontal grooves break up the face of the door. The lever sits on a round rose.'), doorColors),
    item('ig-4', 'doors', t('Derë klasike', 'Classic panel door'),
      t('Dy korniza të holla rrethojnë panelet, me një panel më të lartë në pjesën e sipërme.',
        'Slim mouldings frame the two panels, with a taller panel at the top.'), doorColors),
    item('ig-5', 'doors', t('Derë me dorezë të zezë', 'Black lever door'),
      t('Doreza e zezë bie në sy mbi sipërfaqen e lëmuar me vija horizontale.',
        'A black lever contrasts with the smooth face and horizontal grooves.'), doorColors),
    item('ig-6', 'doors', t('Derë me hapje djathtas', 'Right-hand lever door'),
      t('Doreza në të djathtë dhe menteshat e dukshme në të majtë përshtaten me orientimin e dhomës.',
        'A right-hand lever and exposed hinges on the left suit this room layout.'), doorColors),
    item('classic', 'bedrooms', t('Dhomë gjumi klasike', 'Classic bedroom'),
      t('Krevati me mbështetëse të lartë dhe komodinat e bardha kombinohen me një orman të madh me dyer të kornizuara.',
        'A tall padded headboard and white bedside tables are paired with a large panelled wardrobe.'), classic),
    item('glass', 'kitchens', t('Kuzhinë me vitrinë', 'Glass display kitchen'),
      t('Vitrinat e ndriçuara lidhin kuzhinën me tryezën e ngrënies. Kornizat e errëta përsërisin vijën e banakut.',
        'Lit cabinets connect the kitchen to the dining table. Dark frames echo the line of the worktop.')),
    item('graphite', 'kitchens', t('Kuzhinë me ishull', 'Island kitchen'),
      t('Ishulli qendror ka sirtarë të gjerë dhe një raft druri për shishe. Tri drita të varura ndriçojnë banakun.',
        'The central island combines wide drawers with a wooden bottle rack. Three pendants light the work surface.')),
    item('cocoa', 'kitchens', t('Kuzhinë lineare', 'Single-wall kitchen'),
      t('Një kuzhinë përgjatë një muri të vetëm, me banak të errët, pajisje të integruara dhe dollapë deri në tavan.',
        'A compact layout with a dark counter, integrated appliances and cabinets reaching to the ceiling.'), flatKitchenColors, ['cocoa-side', 'cocoa-close']),
    item('sofa', 'seating', t('Garniturë me kadife', 'Tufted sofa set'),
      t('Një divan i gjelbër mes dy divanëve të errët, me mbështetëse të punuara me kopsa dhe krahë të rrumbullakosur.',
        'A green sofa between two dark companions, each with a buttoned back and rounded arms.')),
    item('horizon', 'doors', t('Dyer me vija horizontale', 'Horizontal panel doors'),
      t('Tri dyer të bardha me doreza metalike, të montuara në një korridor në Prishtinë.',
        'Three white doors with metal handles, fitted in a hallway in Prishtina.')),
    item('butrinti', 'doors', t('Derë me panel të vetëm', 'Single-panel door'),
      t('Derë e bardhë me një panel të vetëm, e prodhuar dhe e montuar për Butrinti Group në Prishtinë.',
        'A white single-panel door made and installed for Butrinti Group in Prishtina.')),
    item('entry', 'doors', t('Dyer të bardha për korridor', 'White hallway doors'),
      t('Dyer të bardha me korniza të thjeshta përgjatë një korridori me dysheme druri.',
        'White doors with simple surrounds along a wood-floored corridor.'))
  ]
  return { items, categories }
}
