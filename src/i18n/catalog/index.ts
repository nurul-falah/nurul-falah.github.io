import { mergeCatalogs } from "../translate";
import { adart } from "./adart";
import { adartRest } from "./adart-rest";
import { content } from "./content";
import { donate } from "./donate";
import { history } from "./history";
import { kabar } from "./kabar";
import { laporanKas } from "./laporanKas";
import { program } from "./program";
import { ui } from "./ui";

export const catalog = mergeCatalogs(ui, content, history, program, adart, adartRest, donate, kabar, laporanKas);
