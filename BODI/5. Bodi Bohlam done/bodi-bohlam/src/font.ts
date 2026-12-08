import {loadFont} from '@remotion/google-fonts/Montserrat';

const {fontFamily} = loadFont('normal', {weights: ['800'], subsets: ['latin']});
export const FONT = fontFamily;
