/* Every nation is drawn as a small shirt: [name, shirt, trim, number colour]. Colours are simplified. */
const N = {
  ALG: ['Algeria', '#ffffff', '#0f7b3e', '#0f7b3e'], ARG: ['Argentina', '#9fd3f2', '#ffffff', '#12211a'], AUT: ['Austria', '#ffffff', '#e63b2e', '#12211a'],
  BEL: ['Belgium', '#d3202c', '#ffc928', '#ffc928'], BRA: ['Brazil', '#ffd23a', '#0f7b3e', '#0f7b3e'], BUL: ['Bulgaria', '#ffffff', '#0f7b3e', '#d3202c'],
  CAN: ['Canada', '#d3202c', '#ffffff', '#ffffff'], CHI: ['Chile', '#d3202c', '#2457d6', '#ffffff'], CMR: ['Cameroon', '#0f7b3e', '#d3202c', '#ffc928'],
  COL: ['Colombia', '#ffd23a', '#1a2c63', '#1a2c63'],
  CRO: ['Croatia', '#ffffff', '#d3202c', '#2457d6'], ENG: ['England', '#ffffff', '#1a2c63', '#1a2c63'], ESP: ['Spain', '#d3202c', '#ffc928', '#ffc928'],
  FRA: ['France', '#2457d6', '#ffffff', '#ffffff'], FRG: ['West Germany', '#ffffff', '#12211a', '#12211a'], GER: ['Germany', '#ffffff', '#12211a', '#12211a'],
  HUN: ['Hungary', '#b8232f', '#ffffff', '#ffffff'], ITA: ['Italy', '#2b6fdc', '#ffffff', '#ffffff'], JPN: ['Japan', '#1f3f9e', '#ffffff', '#ffffff'],
  KOR: ['South Korea', '#e63b2e', '#12211a', '#ffffff'], MAR: ['Morocco', '#c22531', '#0f7b3e', '#ffffff'], MEX: ['Mexico', '#0f7b3e', '#d3202c', '#ffffff'],
  NED: ['Netherlands', '#f57c1f', '#12211a', '#12211a'], POL: ['Poland', '#ffffff', '#d3202c', '#d3202c'], POR: ['Portugal', '#b8232f', '#0f7b3e', '#ffc928'],
  QAT: ['Qatar', '#7d1f3f', '#ffffff', '#ffffff'], RSA: ['South Africa', '#ffc928', '#0f7b3e', '#0f7b3e'], RUS: ['Russia', '#c22531', '#ffffff', '#ffffff'],
  SUI: ['Switzerland', '#d3202c', '#ffffff', '#ffffff'], SWE: ['Sweden', '#ffd23a', '#2457d6', '#2457d6'], TCH: ['Czechoslovakia', '#d3202c', '#2457d6', '#ffffff'],
  TUN: ['Tunisia', '#d3202c', '#ffffff', '#ffffff'], TUR: ['Turkey', '#d3202c', '#ffffff', '#ffffff'], URS: ['Soviet Union', '#b8232f', '#ffffff', '#ffffff'],
  URU: ['Uruguay', '#7fc0ea', '#12211a', '#12211a'], USA: ['United States', '#ffffff', '#1a2c63', '#d3202c'], YUG: ['Yugoslavia', '#2457d6', '#ffffff', '#ffffff'],
};
export const NATIONS = Object.fromEntries(Object.entries(N).map(([code, [name, shirt, trim, ink]]) => [code, { code, name, shirt, trim, ink }]));
/** West Germany's titles count as Germany's, as FIFA records them. */
export const family = (code) => (code === 'FRG' ? 'GER' : code);
export const nameOf = (code) => NATIONS[code]?.name ?? code;
