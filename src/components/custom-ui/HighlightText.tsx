// export function highlightText(
//   text?: string | number | null | undefined,
//   search?: string,
//   columnFilter?: string
// ) {
//   const textValue = text != null ? String(text) : '';
//   if (!textValue) return '';

//   // Priority: columnFilter over search
//   const searchTerm = columnFilter || search || '';

//   if (!searchTerm) {
//     // Preserve semua spasi bahkan tanpa search
//     const preservedText = textValue.replace(/ /g, '&nbsp;');
//     return (
//       <span
//         className="text-sm"
//         dangerouslySetInnerHTML={{ __html: preservedText }}
//       />
//     );
//   }

//   const escapeRegExp = (s: string) =>
//     s.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');

//   const escapedTerm = escapeRegExp(searchTerm);
//   const regex = new RegExp(`(${escapedTerm})`, 'gi');

//   // Split text berdasarkan match untuk process per bagian
//   const parts: string[] = [];
//   let lastIndex = 0;
//   let match;

//   // Reset regex lastIndex
//   const globalRegex = new RegExp(`(${escapedTerm})`, 'gi');

//   while ((match = globalRegex.exec(textValue)) !== null) {
//     // Tambahkan text sebelum match (preserve spasi)
//     if (match.index > lastIndex) {
//       const beforeText = textValue.substring(lastIndex, match.index);
//       parts.push(beforeText.replace(/ /g, '&nbsp;'));
//     }

//     // Tambahkan matched text dengan highlight (preserve spasi)
//     const matchedText = match[0].replace(/ /g, '&nbsp;');
//     parts.push(
//       `<span style="background-color: yellow; font-size: 0.870rem; font-weight: 500; color: black;">${matchedText}</span>`
//     );

//     lastIndex = match.index + match[0].length;
//   }

//   // Tambahkan sisa text setelah match terakhir (preserve spasi)
//   if (lastIndex < textValue.length) {
//     const afterText = textValue.substring(lastIndex);
//     parts.push(afterText.replace(/ /g, '&nbsp;'));
//   }

//   return (
//     <span
//       className="text-sm"
//       dangerouslySetInnerHTML={{ __html: parts.join('') }}
//     />
//   );
// }


export function highlightText(
  text: string | number | null | undefined,
  search: string,
  columnFilter: string = ''
) {
  const textValue = text !== null && text !== undefined ? String(text) : ''; // Pastikan 0 tidak dianggap falsy
  if (!textValue) return '';

  if (!search.trim() && !columnFilter.trim()) return textValue;

  const combinedSearch = search + columnFilter;

  // Regex untuk mencari setiap huruf dari combinedSearch dan mengganti dengan elemen <span> dengan background yellow dan font-size 12px
  const regex = new RegExp(`(${combinedSearch})`, 'gi');

  // Ganti semua kecocokan dengan elemen JSX
  const highlightedText = textValue.replace(
    regex,
    (match) =>
      `<span style="background-color: yellow; font-size: 13px">${match}</span>`
  );

  return (
    <span
      className="text-sm"
      dangerouslySetInnerHTML={{ __html: highlightedText }}
    />
  );
}
