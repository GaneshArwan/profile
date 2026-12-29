const RESPONSIVE_SIZING_RULES = [
  'max-width: 100%',
  'max-height: 100%',
  'width: 100%',
  'height: 100%',
];

export function makeSvgResponsive(svg) {
  if (!svg || typeof svg !== 'string') {
    return svg;
  }

  return svg.replace(/<svg\b([^>]*)>/i, (_, attrs) => {
    const styleMatch = attrs.match(/\s+style="([^"]*)"/i);
    const preservedRules = styleMatch
      ? styleMatch[1]
          .split(';')
          .map((rule) => rule.trim())
          .filter((rule) => rule && !/^(?:max-)?(?:width|height)\s*:/i.test(rule))
      : [];

    const mergedStyle = [...preservedRules, ...RESPONSIVE_SIZING_RULES].join('; ');
    const cleanedAttrs = attrs.replace(/\s+(?:width|height|preserveAspectRatio|style)="[^"]*"/gi, '');

    return `<svg${cleanedAttrs} width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style="${mergedStyle}">`;
  });
}
