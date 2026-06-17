module.exports = {
  'trd-qa': {
    baseUrl:  'https://qa.torrid.oci.s5stratos.com/',
    location: 'Torrid',

    // Available products:
    // '050. Graphics', '052. Denim Bottoms', '054. Dresses-Skirts',
    // '055. Swimwear', '056. Cosplay Costumes', '057. Jackets Outerwear',
    // '058. Sleep & Lounge', '061. Accessories', '062. Lingerie',
    // '063. Footwear', '064. Leggings', '066. TD MISC', '067. Active',
    // '069. Lovesick', '093. Lifestyle', '094. Bras', '095. Panties',
    // '121. Belle Isle', '122. Festi', '123. Lovesick', '124. Nightfall',
    // '125. Retro', '142. Non Denim Bottoms', '143. Apparel Reserve',
    // '144. Curve Reserve', '145. Non Apparel Reserve', '146. Jewelry & Eyewear',
    // '147. Knits', '149. Sweaters', '156. Shapewear'
    product:  '055. Swimwear',
  },
  'bdn-qa': {
    baseUrl:  'https://qa.boden.oci.s5stratos.com/',

    // Available locations: 'Outlet', 'Retail and Concessions', 'Wholesale'
    location: 'Direct and Marketplace',

    // Available products:
    // 'Adult Offers', 'Baby', 'Boys', 'CW Accessories & Homeware',
    // 'Gift Vouchers', 'MW Accessories & Homeware', 'MW Bottoms',
    // 'MW Knitwear', 'MW Nightwear', 'MW Outerwear', 'MW Swimwear', 'MW Tops'
    product:  'Girls',

    // Boden hindsighting range: 2023-W44 to 2024-W40
    // Available weeks: 2023-W44 to 2023-W52, 2024-W01 to 2024-W40
    startWeek: '2024-W30',
    endWeek:   '2024-W36',
  },
};
