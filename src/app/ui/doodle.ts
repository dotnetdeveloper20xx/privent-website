import { Component, input } from '@angular/core';

export type DoodleName =
  | 'platform'
  | 'rename'
  | 'names'
  | 'company'
  | 'licence'
  | 'signpost'
  | 'fork'
  | 'questions'
  | 'versions'
  | 'minutes'
  | 'robot'
  | 'audit'
  | 'products'
  | 'cloud'
  | 'barrier'
  | 'oneway'
  | 'server'
  | 'calendar'
  | 'mainframe'
  | 'patch'
  | 'log'
  | 'disagree'
  | 'plugin';

/** What the expert has drawn on the board: 240 wide and 160 high. One for each article. */
@Component({
  // Only an SVG group can hold a drawing inside another drawing, so this is not an element of its own.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'svg:g[appDoodle]',
  template: `
    @switch (name()) {
      @case ('platform') {
        <svg:path class="wash" d="M88 42h66v78H88z" />
        <svg:path d="M85 40h68v80H85zM92 47h54v66H92zM98 120v8M140 120v8" />
        <svg:circle cx="119" cy="80" r="15" />
        <svg:path d="M119 80l9-7M119 65v-5M119 100v-5M104 80h-5M139 80h-5" />
        <svg:circle cx="28" cy="66" r="9" />
        <svg:path d="M13 98c1-14 7-20 15-20s14 6 15 20M50 80h26M70 74l7 6-7 6" />
        <svg:path d="M184 30h42v26h-42zM184 67h42v26h-42zM184 104h42v26h-42z" />
        <svg:path d="M192 43h1M192 80h1M192 117h1M202 43h16M202 80h16M202 117h16" />
        <svg:path d="M160 72l18-24M160 80h18M160 88l18 24" />
        <svg:text x="28" y="122">you</svg:text>
        <svg:text x="119" y="147">vault</svg:text>
        <svg:text x="205" y="150">servers</svg:text>
      }
      @case ('rename') {
        <svg:path class="wash" d="M136 58h84v44h-84z" />
        <svg:path d="M28 48h76v40H28L12 68zM26 68h1M133 56h84v44h-84l-16-22z" />
        <svg:circle cx="131" cy="78" r="3" />
        <svg:text class="mid" x="66" y="74">CyberArk</svg:text>
        <svg:text class="big" x="177" y="87">Idira</svg:text>
        <svg:path class="accent" d="M32 62l68 13M33 74l66-11" />
        <svg:path d="M66 40c14-24 72-28 100-1M157 38l10 3 3-11M62 116h112M78 128h80" />
      }
      @case ('names') {
        <svg:path class="wash" d="M138 34h82v24h-82zM138 70h82v24h-82zM138 106h82v24h-82z" />
        <svg:path d="M20 32h72v24H20zM20 68h72v24H20zM20 104h72v24H20z" />
        <svg:path d="M136 32h82v24h-82zM136 68h82v24h-82zM136 104h82v24h-82z" />
        <svg:path d="M30 44h40M30 80h50M30 116h34M146 44h54M146 80h44M146 116h60" />
        <svg:path
          d="M100 44h26M120 39l7 5-7 5M100 80h26M120 75l7 5-7 5M100 116h26M120 111l7 5-7 5"
        />
        <svg:text x="56" y="22">before</svg:text>
        <svg:text x="177" y="22">now</svg:text>
      }
      @case ('company') {
        <svg:path class="wash" d="M126 90h48v34h-48z" />
        <svg:path d="M92 16h58v34H92zM120 50v18M35 88V68h172v20M92 68v20M150 68v20" />
        <svg:path d="M12 88h48v34H12zM68 88h48v34H68zM124 88h48v34h-48zM182 88h48v34h-48z" />
        <svg:path d="M100 34h42M104 26h20" />
        <svg:text class="small" x="36" y="109">network</svg:text>
        <svg:text class="small" x="92" y="109">Cortex</svg:text>
        <svg:text class="mid" x="148" y="111">Idira</svg:text>
        <svg:text class="small" x="206" y="109">Unit 42</svg:text>
        <svg:path class="accent" d="M118 82c20-10 52-8 62 8 8 16 0 40-28 42-32 2-46-20-38-40" />
      }
      @case ('licence') {
        <svg:path class="wash" d="M32 36h84v96H32z" />
        <svg:path d="M28 32h84v98H28zM42 52l5 6 9-12M42 78l5 6 9-12M42 104l5 6 9-12" />
        <svg:path d="M66 53h34M66 79h28M66 105h32" />
        <svg:path d="M140 32h76v98h-76zM154 48h10v10h-10zM154 74h10v10h-10zM154 100h10v10h-10z" />
        <svg:path d="M174 53h28M174 79h32M174 105h22" />
        <svg:text x="70" y="22">included</svg:text>
        <svg:text x="178" y="22">extra?</svg:text>
        <svg:path class="accent" d="M196 118c18-4 30 4 28 14s-26 14-36 6-2-18 14-20" />
      }
      @case ('signpost') {
        <svg:path class="wash" d="M96 26h90l14 13-14 13H96z" />
        <svg:path
          d="M116 14v10M124 14v10M116 50v10M124 50v10M116 86v10M124 86v10M116 122v22M124 122v22M92 24h90l14 13-14 13H92z"
        />
        <svg:path d="M148 60H56L42 73l14 13h92zM96 96h84l14 13-14 13H96z" />
        <svg:text x="140" y="43">support</svg:text>
        <svg:text x="98" y="79">documents</svg:text>
        <svg:text x="142" y="115">training</svg:text>
        <svg:path d="M84 144c18-6 52-6 72 0M36 144c8-3 14-3 22 0M184 144c8-3 16-3 26 0" />
      }
      @case ('fork') {
        <svg:path
          class="wash"
          d="M106 152c0-32-6-44-30-66l12-10c16 14 24 24 32 40 8-16 16-26 32-40l12 10c-24 22-30 34-30 66z"
        />
        <svg:path d="M104 152c0-32-6-46-54-84M136 152c0-32 6-46 54-84M112 96V44M128 96V44" />
        <svg:path
          d="M112 96C104 82 92 70 66 54M128 96c8-14 20-26 46-42M120 146v-8M120 126v-8M120 106v-8"
        />
        <svg:text x="38" y="50">stay</svg:text>
        <svg:text x="120" y="30">upgrade</svg:text>
        <svg:text x="202" y="50">move</svg:text>
        <svg:path d="M186 34c-8 0-10-12 0-13 2-10 18-12 22-2 12-2 14 14 2 15z" />
      }
      @case ('questions') {
        <svg:path class="wash" d="M24 26h92v112H24z" />
        <svg:path d="M20 22h92v112H20zM34 42h8M34 60h8M34 78h8M34 96h8M34 114h8" />
        <svg:path d="M52 42h46M52 60h36M52 78h44M52 96h30M52 114h40" />
        <svg:path class="thick" d="M148 62c-2-26 48-32 50-4 1 20-24 20-24 42M174 118v2" />
        <svg:path class="accent" d="M214 34l10-8M218 52l12-1M136 30l-8-8" />
      }
      @case ('versions') {
        <svg:path class="wash" d="M154 52h66v92h-66z" />
        <svg:path d="M14 144v-32h66V82h68V50h70v94zM80 112v32M148 82v62" />
        <svg:text class="mid" x="47" y="133">14.4</svg:text>
        <svg:text class="mid" x="114" y="120">15.0</svg:text>
        <svg:text class="big" x="184" y="106">15.2</svg:text>
        <svg:path d="M184 50V16l26 9-26 9" />
        <svg:path class="accent" d="M34 98c12-46 74-74 122-66M146 25l11 7-9 9" />
      }
      @case ('minutes') {
        <svg:circle class="wash" cx="74" cy="82" r="46" />
        <svg:circle cx="70" cy="80" r="47" />
        <svg:path
          d="M70 80V48M70 80l20 13M70 38v-4M70 126v-4M28 80h-4M116 80h-4M58 22h24M70 22v10"
        />
        <svg:circle cx="154" cy="62" r="15" />
        <svg:path d="M168 66l44 14-3 11M200 77l-3 10M190 74l-3 9" />
        <svg:path stroke-dasharray="5 7" d="M150 112c18 10 40 12 62 2" />
        <svg:text x="180" y="142">then gone</svg:text>
      }
      @case ('robot') {
        <svg:path class="wash" d="M56 44h68v46H56zM64 98h56v40H64z" />
        <svg:path
          d="M52 40h70v48H52zM87 40V26M60 96h56v42H60zM60 104H42v22M116 104h20v-10M74 138v8M102 138v8"
        />
        <svg:circle cx="87" cy="22" r="4" />
        <svg:circle cx="73" cy="60" r="5" />
        <svg:circle cx="101" cy="60" r="5" />
        <svg:path d="M74 76c8 5 18 5 26 0M76 108h24v16H76zM81 114h6M81 119h14" />
        <svg:circle cx="150" cy="86" r="11" />
        <svg:path d="M161 86h36v9M186 86v8" />
        <svg:path class="accent" d="M206 40c0-18 26-18 24-2-1 10-12 9-12 20M218 70v1" />
        <svg:text x="186" y="126">who owns it?</svg:text>
      }
      @case ('audit') {
        <svg:path class="wash" d="M42 24h92v116H42z" />
        <svg:path d="M38 20h72l22 22v96H38zM110 20v22h22" />
        <svg:path
          d="M52 48l5 6 9-12M52 74l5 6 9-12M52 100l5 6 9-12M76 50h28M76 76h40M76 102h22M54 124h50"
        />
        <svg:circle cx="160" cy="88" r="30" />
        <svg:path class="thick" d="M182 110l30 30" />
        <svg:path d="M146 80c4-8 12-12 20-10" />
      }
      @case ('products') {
        <svg:path
          class="wash"
          d="M18 24h62v48H18zM160 24h62v48h-62zM18 94h62v48H18zM160 94h62v48h-62z"
        />
        <svg:path d="M16 22h62v48H16zM158 22h62v48h-62zM16 92h62v48H16zM158 92h62v48h-62z" />
        <svg:path d="M34 36v20h26V36M42 36v12M52 36v12M174 50c6-14 26-14 32 0-6 12-26 12-32 0z" />
        <svg:path
          d="M34 122c-8-14 14-22 18-10 12-2 12 14 2 14H38zM174 106h30v20h-30zM182 106v-6h14v6"
        />
        <svg:circle cx="118" cy="82" r="21" />
        <svg:text class="mid" x="118" y="88">you</svg:text>
        <svg:path class="accent" d="M78 60l24 10M158 60l-24 10M78 104l24-10M158 104l-24-10" />
      }
      @case ('cloud') {
        <svg:path class="wash" d="M142 96c-22 0-22-30 0-32 4-26 42-26 48-4 24-2 28 36 2 36z" />
        <svg:path d="M140 94c-22 0-22-30 0-32 4-26 42-26 48-4 24-2 28 36 2 36z" />
        <svg:path d="M18 56h62v24H18zM18 84h62v24H18zM18 112h62v24H18zM28 68h1M28 96h1M28 124h1" />
        <svg:path d="M42 68h26M42 96h26M42 124h26" />
        <svg:path class="accent" d="M88 72c10-14 18-18 28-18M110 48l8 6-6 8" />
        <svg:path d="M154 80l9 9 17-20" />
        <svg:text x="49" y="42">yours</svg:text>
        <svg:text x="166" y="120">theirs</svg:text>
      }
      @case ('barrier') {
        <svg:path class="wash" d="M34 62h172v24H34z" />
        <svg:path d="M32 60h172v24H32zM52 84v52M184 84v52M42 136h20M174 136h20" />
        <svg:path d="M52 84l16-24M80 84l16-24M108 84l16-24M136 84l16-24M164 84l16-24" />
        <svg:circle class="accent" cx="118" cy="34" r="16" />
        <svg:text class="mid" x="118" y="40">15.2</svg:text>
        <svg:text x="118" y="122">four things</svg:text>
      }
      @case ('oneway') {
        <svg:path class="wash" d="M44 44h112V26l46 38-46 38V84H44z" />
        <svg:path d="M42 42h112V24l46 38-46 38V82H42z" />
        <svg:text class="mid" x="104" y="68">one way</svg:text>
        <svg:path stroke-dasharray="6 7" d="M190 120H58M70 110l-14 10 14 10" />
        <svg:path class="accent" d="M112 108l24 24M136 108l-24 24" />
      }
      @case ('server') {
        <svg:path class="wash" d="M30 34h76v100H30z" />
        <svg:path d="M28 32h76v28H28zM28 66h76v28H28zM28 100h76v28H28z" />
        <svg:path d="M40 46h1M40 80h1M40 114h1M54 46h36M54 80h36M54 114h36" />
        <svg:path class="accent" d="M116 66c14-16 26-16 38-4M146 52l10 10-13 5" />
        <svg:path d="M164 50h56v28h-56zM164 84h56v28h-56zM176 64h1M176 98h1M188 64h22M188 98h22" />
        <svg:text x="66" y="150">2016</svg:text>
        <svg:text x="192" y="134">new</svg:text>
      }
      @case ('calendar') {
        <svg:path class="wash" d="M32 46h96v24H32z" />
        <svg:path d="M30 34h96v96H30zM30 60h96M54 24v18M102 24v18" />
        <svg:path d="M46 76h8M74 76h8M102 76h8M46 94h8M74 94h8M102 94h8M46 112h8M74 112h8" />
        <svg:circle class="accent" cx="106" cy="94" r="12" />
        <svg:path d="M150 60h66v42h-66zM142 112h82l-6-10h-70zM174 74l8 8 14-16" />
        <svg:path d="M130 94c4 0 8-2 12-6" />
        <svg:text x="183" y="134">agents first</svg:text>
      }
      @case ('mainframe') {
        <svg:path class="wash" d="M26 30h58v100H26z" />
        <svg:path
          d="M24 28h58v100H24zM36 42h34v20H36zM36 74h34M36 84h34M36 94h34M44 112h1M58 112h1"
        />
        <svg:path d="M90 78h28M118 68v20M126 60v36h12c20 0 20-36 0-36z" />
        <svg:path stroke-dasharray="5 7" d="M160 78h22" />
        <svg:path d="M188 56h34v44h-34zM196 70h18M196 82h12" />
        <svg:path class="accent" d="M162 66l14 24M176 66l-14 24" />
        <svg:text x="53" y="148">AS400</svg:text>
      }
      @case ('patch') {
        <svg:path class="wash" d="M30 32h112v78H30z" />
        <svg:path d="M28 30h112v78H28zM28 48h112M38 39h1M47 39h1M56 39h1" />
        <svg:path d="M66 66l36 24M60 76l12-18 38 26-12 18zM80 74l-4 8M92 82l-4 8" />
        <svg:path class="thick" d="M196 104l22 24" />
        <svg:circle cx="178" cy="84" r="26" />
        <svg:path class="accent" d="M170 92v-6M178 94v-14M186 90v-4" />
        <svg:text x="84" y="132">who came in?</svg:text>
      }
      @case ('log') {
        <svg:path class="wash" d="M34 26h100v112H34z" />
        <svg:path d="M32 24h100v112H32zM46 42h52M46 58h70M46 90h64M46 106h42M46 122h58" />
        <svg:path d="M46 74h14" />
        <svg:text x="92" y="79">* * * *</svg:text>
        <svg:circle class="accent" cx="92" cy="74" r="24" />
        <svg:path class="thick" d="M112 92l22 22" />
        <svg:path d="M160 60h44v52h-44zM168 48h44v52M176 36h44v52" />
        <svg:text x="186" y="134">copies</svg:text>
      }
      @case ('disagree') {
        <svg:path class="wash" d="M26 34h72v96H26zM144 34h72v96h-72z" />
        <svg:path d="M24 32h72v96H24zM142 32h72v96h-72zM36 88h46M36 100h36M36 112h42" />
        <svg:path d="M154 88h46M154 100h36M154 112h42" />
        <svg:text class="big" x="60" y="68">yes</svg:text>
        <svg:text class="big" x="178" y="68">no</svg:text>
        <svg:path class="accent" d="M106 60h28M106 74h28M126 50l-14 34" />
      }
      @case ('plugin') {
        <svg:path class="wash" d="M26 48h74v64H26z" />
        <svg:path d="M24 46h74v64H24zM36 60h50M36 74h38M36 96h28" />
        <svg:path d="M98 78h16M114 62v32h12c18 0 18-32 0-32zM140 72h12M140 84h12" />
        <svg:path d="M160 46h56v64h-56zM160 66h-8v24h8M182 66v8M196 66v8M178 90c8 6 16 6 24 0" />
        <svg:path class="accent" d="M126 40V24M108 44l-9-12M144 44l9-12" />
        <svg:text x="62" y="130">CPM</svg:text>
        <svg:text x="188" y="130">odd one</svg:text>
      }
    }
  `,
})
export class Doodle {
  readonly name = input.required<DoodleName>({ alias: 'appDoodle' });
}
