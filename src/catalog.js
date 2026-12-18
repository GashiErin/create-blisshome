export const phone = '+383 48 805 807'
export const secondaryPhone = '+383 44 805 807'
export const tel = value => 'tel:' + value.replaceAll(' ', '')
export const whatsapp = message => 'https://wa.me/38348805807?text=' + encodeURIComponent(message)
// Temporary midpoint on the Vushtrri–Prishtinë road. Replace with the showroom pin.
const mapCoordinates = '42.73418,21.06844'
export const directions = 'https://www.google.com/maps/search/?api=1&query=' + mapCoordinates
export const mapEmbed = lang => `https://www.google.com/maps?q=${mapCoordinates}&z=12&hl=${lang}&output=embed`
export const facebook = 'https://www.facebook.com/blisshome.ks/'
export const instagram = 'https://www.instagram.com/blisshome.ks/'
export const image = id => '/images/' + id + '.webp'
export const counter = value => String(value).padStart(2, '0')

export function catalog(t) {
  const categories = {
    kitchens: t('Kuzhina', 'Kitchens'),
    doors: t('Dyer të brendshme', 'Interior doors'),
    bedrooms: t('Dhoma gjumi', 'Bedrooms'),
    wardrobes: t('Ormanë', 'Wardrobes'),
    seating: t('Dhoma dite', 'Living rooms'),
    work: t('Ambiente pune', 'Workspaces'),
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

  // Each installation has a small grid image and one or more full-size views.
  function installation(id, category, title, description, count = 1, note = '') {
    const views = Array.from({ length: count - 1 }, (_, i) => id + '-' + (i + 2))
    return { ...item(id, category, title, description, [], views), card: id + '-card', note }
  }

  const bedding = t('Shtrojat janë shtuar digjitalisht.', 'Bedding added digitally.')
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
    installation('midnight', 'kitchens', t('Kuzhinë e zezë me dru', 'Black kitchen with wood accents'),
      t('Ndriçimi nën dollapët e zinj me vija vertikale nxjerr në pah panelin në ngjyrë druri. Në njërin skaj ka një vitrinë të ngushtë.',
        'Light falls from the fluted black cabinets onto a wood-grain backsplash. A narrow glass cabinet stands at one end.')),
    item('walnut', 'wardrobes', t('Orman me xham të errët', 'Smoked-glass wardrobe'),
      t('Dyert prej xhami me profile të zeza hapen mbi rafte, sirtarë dhe varëse të ndriçuara nga brenda.',
        'Black-framed glass doors open onto shelves, drawers and hanging rails with integrated lighting.'),
      [], ['walnut-open', 'walnut-side', 'walnut-wide']),
    installation('alpine', 'kitchens', t('Kuzhinë e bardhë me ishull', 'White breakfast island'),
      t('Ishulli me sipërfaqe të bardhë ka vend për tri ulëse. Nga ana tjetër ka sirtarë të gjerë pranë pllakës së gatimit.',
        'The white island seats three along one side. Wide drawers sit below the cooktop on the kitchen side.'), 4),
    installation('channeled', 'bedrooms', t('Krevat me panele të rrumbullakosura', 'Channel-tufted bed'),
      t('Panelet e buta të mbështetëses së gjerë vazhdojnë përgjatë anëve dhe pjesës së përparme të krevatit.',
        'Rounded upholstered panels repeat across the wide headboard, along the sides and around the foot of the bed.'), 1, bedding),
    installation('salon', 'work', t('Mobilje për sallon bukurie', 'Salon furnishings'),
      t('Raftet mes pasqyrave me hark mbajnë produktet pranë secilës ulëse. Një divan i lakuar krijon këndin e pritjes.',
        'Shelving between the arched mirrors keeps products close to each station. A curved sofa forms the waiting area.'), 4),
    installation('diagonal', 'doors', t('Derë me vija diagonale', 'Diagonal groove door'),
      t('Dy vija të pjerrëta përshkojnë derën gri. Korniza është në të njëjtën nuancë, me dorezë të zezë.',
        'Two fine diagonal lines cross the grey door, paired with a matching frame and a black lever.')),
    item('olive', 'doors', t('Dyer në ngjyrë ulliri', 'Olive doors'),
      t('Dyer në ngjyrë ulliri me doreza të zeza. Në këtë projekt, ngjyra e thellë e dyerve thekson tonet e ngrohta të travertinit.',
        'Olive doors with black handles, set against warm travertine walls in this interior.')),
    item('stone', 'kitchens', t('Kuzhinë me banak këndor', 'Peninsula kitchen'),
      t('Banaku kthehet drejt dhomës dhe krijon një vend të dytë për përgatitjen e ushqimit. Fasadat e rrafshëta mbajnë të njëjtin ritëm në të dy muret.',
        'A return counter creates a second prep area facing the room. Flat cabinet fronts continue along both walls.'), flatKitchenColors, ['stone-side', 'stone-detail', 'stone-front', 'stone-counter']),
    installation('oat', 'kitchens', t('Kuzhinë bezhë me dru', 'Beige and wood kitchen'),
      t('Dollapi i lartë me pamje druri përfshin furrën. Përballë banakut këndor është tryeza e ngrënies me këmbë të zeza.',
        'A tall wood-grain cabinet houses the oven. The dining table sits opposite the L-shaped counter.'), 3),
    item('wardrobe', 'wardrobes', t('Orman nga muri në mur', 'Fitted wardrobe'),
      t('Dyert e gjata dhe dorezat e holla krijojnë një sipërfaqe të rregullt përgjatë të gjithë murit.',
        'Full-height doors and slim handles form a continuous wall of storage.'), wardrobeColors),
    item('hall', 'halls', t('Paradhomë me panele druri', 'Slatted hallway unit'),
      t('Një komodinë e varur me sirtarë dhe panele vertikale druri e mban dyshemenë të lirë në hyrje.',
        'A floating drawer unit and vertical wood slats keep the entrance floor clear.')),
    installation('lagoon', 'bedrooms', t('Krevat me rafte të ndriçuara', 'Bed with illuminated shelves'),
      t('Tri rafte të hapura ndriçojnë mbështetësen në ngjyrë të gjelbër të thellë. Ormani i bardhë vazhdon mbi krevat.',
        'Three lit cubbies sit above the deep teal headboard. White cabinets extend from the wardrobe over the bed.'), 2, bedding),
    installation('slate', 'kitchens', t('Kuzhinë me banak gri', 'Kitchen with a grey peninsula'),
      t('Banaku gri kthehet në formë U dhe përfundon te vitrina me kornizë të zezë. Dorezat e zeza dallohen mbi dyert e bardha.',
        'A grey worktop wraps around three sides of the kitchen and ends at a glass display case. Black pulls stand out against the white framed doors.'), 1,
      t('Llambat e përkohshme janë hequr digjitalisht.', 'Temporary lights removed digitally.')),
    installation('cinema', 'seating', t('Mur TV me ndriçim', 'Backlit TV wall'),
      t('Një panel me vija vertikale dhe ndriçim të fshehtë rrethon televizorin. Dy vitrina të holla ngrihen mbi komodinën e varur.',
        'Concealed lighting outlines the slatted TV panel. Two slender display cases rise above the floating console.'), 3),
    installation('fluted', 'doors', t('Derë gri me kanale vertikale', 'Fluted grey door'),
      t('Vijat vertikale shtrihen nga lart deri poshtë derës gri dhe lënë një pjesë të lëmuar pranë dorezës.',
        'Full-height fluting runs down the grey door, leaving a smooth strip around the handle.')),
    installation('linen', 'kitchens', t('Kuzhinë këndore pa doreza', 'Handleless corner kitchen'),
      t('Dollapët bezhë shfrytëzojnë këndin deri në tavan. Banaku i zi lidh furrën me lavamanin përballë panelit të çelët me damarë.',
        'Beige cabinets fill the corner up to the ceiling. A black counter runs from the oven to the sink beneath a pale veined backsplash.')),
    installation('gallery', 'wardrobes', t('Orman me dyer të kornizuara', 'Panelled wardrobe'),
      t('Dyert e bardha me nga dy panele mbulojnë murin përgjatë dhomës. Dorezat e errëta vendosen në çift.',
        'A row of white two-panel doors spans the bedroom wall, with dark handles arranged in pairs.')),
    installation('desks', 'work', t('Tavolina me bibliotekë', 'Desks and wall storage'),
      t('Dy tavolinat përballë bibliotekës kanë të njëjtën ngjyrë druri si dollapët. Raftet e errëta ndajnë dyert e larta.',
        'Two desks match the wood grain of the full-height cabinets behind them. Dark open shelves separate the cabinet doors.')),
    installation('contrast', 'kitchens', t('Kuzhinë bardhë e zi', 'Black and white kitchen'),
      t('Sipërfaqja e zezë e punës vazhdon në mur dhe zbret deri në dysheme në skajin e banakut. Dollapët e bardhë kanë doreza të vogla të rrumbullakëta.',
        'The black counter continues up the wall and down to the floor at one end. Small round knobs accent the white cabinets.')),
    installation('showcase', 'wardrobes', t('Orman me vitrinë qendrore', 'Wardrobe with a glass centre'),
      t('Dy dyer prej xhami të errët ndajnë dy palët e dyerve me panele. Në të dy skajet ka rafte xhami të hapura.',
        'Two dark glass doors sit between pairs of panelled doors. Open glass shelves flank the wardrobe at both ends.'), 1,
      t('Ndriçimi dhe sfondi janë rregulluar digjitalisht.', 'Lighting and background retouched digitally.')),
    installation('cottage', 'bedrooms', t('Dhomë me dy krevate', 'Twin sleeping alcoves'),
      t('Dy krevate në ngjyrë blu dhe vishnje ndahen nga një orman i bardhë. Panelet e veshura ndjekin formën e çatisë mbi secilin krevat.',
        'A white wardrobe separates the blue and burgundy beds. Upholstered panels follow the roof-shaped openings above them.'), 3),
    installation('boardroom', 'work', t('Tavolinë mbledhjesh', 'Meeting table and shelves'),
      t('Tavolina e gjatë me këmbë të zeza shoqërohet me rafte të hapura dhe dollapë të ulët përgjatë murit.',
        'A long table on black legs pairs with open shelving and low cabinets along the wall.'), 3),
    installation('umber', 'kitchens', t('Kuzhinë me panel të errët', 'Kitchen with a dark wood recess'),
      t('Paneli me pamje druri të errët shtrihet pas lavamanit dhe pllakës së gatimit. Dollapët e bardhë vazhdojnë në murin anësor.',
        'The sink and cooktop sit in a dark wood-grain recess. White storage cabinets wrap around the adjacent wall.'), 3),
    installation('organizer', 'wardrobes', t('Orman me rafte dhe sirtarë', 'Wardrobe with divided storage'),
      t('Dy ndarje me shufra për varëse zënë qendrën e ormanit. Në anët e tij ka rafte të hapura dhe sirtarë.',
        'Two hanging sections occupy the centre of the wardrobe, flanked by shelves and a stack of drawers.'), 2),
    installation('paneling', 'work', t('Veshje muri për zyrë', 'Office wall panelling'),
      t('Një vijë e zezë ndan panelet në dy nivele. Ndriçimi pranë tavanit ndjek murin mbi tavolinat e punës.',
        'A black line divides the wood-grain wall into two tiers. Concealed lighting follows the top of the panels above the desks.'), 2),
    installation('inset', 'doors', t('Derë me kornizë të hollë', 'Slim border door'),
      t('Një kornizë e hollë drejtkëndore ndjek skajet e derës së bardhë, me dorezë në ngjyrë argjendi.',
        'A slim rectangular border follows the edges of the white door, with a silver-toned lever.')),
    installation('flush', 'doors', t('Dyer të lëmuara', 'Smooth white doors'),
      t('Dy dyer me faqe të lëmuara dhe doreza të zeza vendosen përgjatë korridorit me ndriçim të fshehtë.',
        'Two plain white doors with black handles line a hallway with concealed ceiling lighting.')),
    installation('outline', 'doors', t('Derë me tri vija', 'Three-groove door'),
      t('Tri vija të holla horizontale ndajnë derën në katër pjesë. Doreza e zezë ka bazë katrore.',
        'Three fine horizontal grooves divide the door into four sections. A square plate frames the black lever.')),
    installation('double', 'doors', t('Dyer për hyrje këndore', 'Corner door pair'),
      t('Dy dyer të bardha me vija të holla takohen në kënd. Dorezat e zeza janë vendosur në anët e jashtme.',
        'Two white doors with fine grooves meet at a corner. Their black handles sit on the outer edges.')),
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
        'A white single-panel door made and installed for Butrinti Group in Prishtina.'), [], ['butrinti-hall', 'butrinti-side']),
    item('entry', 'doors', t('Dyer të bardha për korridor', 'White hallway doors'),
      t('Dyer të bardha me korniza të thjeshta përgjatë një korridori me dysheme druri.',
        'White doors with simple surrounds along a wood-floored corridor.'))
  ]
  return { items, categories }
}
