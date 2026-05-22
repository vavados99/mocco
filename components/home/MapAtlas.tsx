'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CountUp } from '@/components/motion/CountUp';

// District paths from MapKharkiv (1000×800 viewBox).
const PATHS: Array<{ id: string; d: string; label: string; count: number }> = [
  { id: 'shevchenkivskyi', label: 'Шевченківський', count: 24, d: 'M267.4 228.7 L268 229.6 L273.3 227.6 L283.5 229.6 L285 230.8 L296.2 254.6 L303 285.1 L305.2 286.7 L310.2 288.1 L352.5 349.8 L354.1 357.6 L352.7 374.7 L353.7 377.6 L379.7 388 L381.3 391.6 L382.5 403.5 L384.7 410.3 L386.4 410.3 L387.1 412.9 L388.8 413.8 L391.9 413.6 L396.9 411.1 L396.9 402 L395.3 398 L395.4 394.1 L404.3 353.8 L406.3 348.8 L441.4 299.8 L488.7 223.6 L488.6 218.8 L466.5 146.6 L456.6 86.8 L457.4 86.3 L456.9 81.9 L455.6 82.1 L455.3 78.7 L452 79.1 L411.7 98.8 L390.7 113.1 L388.7 110.6 L387.7 96.1 L389.2 92.6 L395.1 87.3 L397.7 81 L392.8 69.6 L376.9 75.7 L371.2 76.7 L360.3 88.9 L362.2 90.4 L356.3 98 L354.8 97.5 L339.8 116.3 L340.2 119.8 L336.3 116.3 L316.8 141.3 L325 147.3 L318.2 157.1 L318.8 157.9 L309.4 166.7 L303 169.6 L304.6 171.2 L295.2 180.6 L296.1 181.7 L292.9 184.5 L289.5 185.5 L278.9 185.7 L280.9 188.1 L280.5 192.2 L267.5 199.1 L266.8 198.4 L265.4 198.9 L263.5 201 L259.2 203.3 L260.8 206.2 L259.8 206.9 L260.2 208.7 L267.4 228.7 Z' },
  { id: 'kyivskyi', label: 'Київський', count: 22, d: 'M392.8 69.6 L397.7 81 L395.1 87.3 L389.2 92.6 L387.6 96.6 L388.8 111.1 L391.4 112.9 L410.5 99.5 L434.3 87.6 L452 79.1 L455.3 78.7 L455.6 82.1 L456.9 81.9 L456.9 79.7 L460 80 L461.3 78.9 L462.1 77.9 L462 74.3 L468.4 57.7 L468.1 52.8 L466.6 51.7 L472.2 38.5 L481 34.2 L484.8 34.4 L485.1 33.2 L480.9 30.7 L478.2 24.3 L477.9 20 L475.2 20.4 L472.8 24.4 L467.7 27.5 L453.5 29 L447 32.4 L443.9 31.4 L442.2 35 L439.3 36 L439.7 38.7 L435.9 38 L435.7 41.2 L433.5 41.2 L424.8 52.6 L423.5 52.1 L422.9 53.2 L423.7 55.2 L421.8 57.8 L422.3 58.7 L417.1 60.1 L413.7 59.6 L411.7 63.4 L392.8 69.6 Z M395.4 394.9 L404.3 353.8 L407.9 345.7 L441.4 299.8 L488.7 223.6 L488.6 218.8 L466.5 146.6 L456.6 86.8 L457.4 86.3 L458 91.3 L461 94.5 L464.5 95.1 L474.4 104.6 L486.3 103.1 L487.7 120.4 L493.7 130.3 L493.5 135 L507 141.2 L518.9 145 L521.6 153 L524.1 155.3 L527.4 155.2 L526.6 153.5 L535.5 151.4 L535.4 150 L538.6 149.3 L539.1 146.2 L543.6 146.2 L543.8 148.7 L549.2 155.6 L549.4 157 L547.1 160 L550.2 160.3 L558.2 173.2 L563.8 172.4 L565.4 186.4 L567.5 194.5 L575 191.5 L581.2 191.7 L581.3 190.3 L595.3 180.6 L598.1 176.7 L601.8 175.2 L601.8 172.5 L604.1 171.5 L605.2 171.6 L605.3 172.8 L612.9 171.7 L617 169 L619.2 168.6 L618.1 163.6 L619.1 160.9 L625.5 163.4 L645.1 155 L645.3 153.9 L613.3 120.5 L615.1 118.9 L657.4 164.8 L662.8 171.4 L671.6 185 L674.8 179.3 L677.6 179.7 L674.2 189.3 L659.9 215 L703.7 245.5 L701.3 252.3 L691.6 267 L641.2 248.5 L603.1 320.3 L550.8 372.6 L546 370.1 L542.3 369.7 L519.8 383.1 L492.8 396.9 L481.9 374.4 L475.6 372.3 L463.6 372.6 L450.9 378.9 L447.6 383.2 L444.7 389.7 L441.3 392.1 L427.6 394.5 L418.3 399.1 L414.4 403.1 L415.2 409.4 L412.9 410.2 L397 406.2 L395.4 394.9 Z' },
  { id: 'slobidskyi', label: 'Слобідський', count: 18, d: 'M434.5 446.3 L442.5 452.7 L452.1 464.5 L454.2 469.3 L452.7 493.1 L455.6 531.9 L455.7 559.3 L460.5 602.6 L487.6 651.3 L494.1 670.7 L494.3 669.2 L503.2 668.4 L508.1 665.3 L516.3 666.6 L517.9 658.8 L516.9 658.1 L517 656.6 L520.5 643.7 L530.8 635.7 L547.7 632 L550.7 628.3 L563.1 626.6 L565.3 624.9 L562.2 623.8 L562.2 618.8 L559 618.6 L558.2 616.1 L566.4 607.3 L552.6 592.3 L547.8 588.6 L547.8 587.4 L604.4 575.3 L601.5 568.7 L602.3 567.5 L601.2 565.1 L599.9 550.6 L606.5 528 L560.1 514.8 L550.1 512.9 L546.3 527.9 L545.9 534.8 L510.2 552.4 L502.1 552.5 L501.9 543.1 L513.2 539.6 L511.8 534.9 L533.2 531.7 L535.4 529.4 L536.3 523.5 L530.8 515.4 L514.5 509 L515 507.3 L517.4 507.9 L517.6 506 L525.8 508.3 L526.2 506.4 L530.3 507.4 L541.3 463.4 L508.1 440.6 L484.6 419.1 L466.5 416.1 L458.4 414.9 L434.5 446.3 Z' },
  { id: 'kholodnohirskyi', label: 'Холодногірський', count: 12, d: 'M132.3 405 L122.2 428.9 L140.7 433.1 L140.4 442.3 L142.6 450.6 L145.8 450.7 L149.7 449 L150.8 459.2 L152.4 459.2 L152.9 460.7 L169 459.9 L172.9 478.3 L173.4 485.3 L172.6 488.7 L166 496.2 L194.8 492.4 L199.7 490.8 L275.3 436.8 L305.9 420.8 L320.1 418.1 L384.7 410.3 L382.5 403.5 L380.5 388.8 L378.4 387 L353.7 377.6 L352.7 374.7 L354.1 357.6 L351.4 347.6 L310.2 288.1 L305.2 286.7 L303 285.1 L296.2 254.6 L285 230.8 L283.5 229.6 L273.3 227.6 L264.9 229.8 L264.1 226.9 L262.7 227 L261.7 224.2 L260.7 224.3 L258.9 212.7 L257.3 213 L256.4 205.9 L258.1 205.6 L257.8 203.9 L240.7 211.9 L238.7 211.3 L227.3 217 L226.8 218.5 L230.3 228.2 L232 230.4 L231.5 230.9 L235 235.4 L237.5 241.2 L248.5 252.6 L247.1 255.6 L247.6 256.3 L246.2 257.8 L243.8 257.8 L243.4 260.8 L235.4 261.9 L235.2 264.2 L242.3 269 L242.4 271.5 L243.2 271 L240.2 313.2 L249.8 332.8 L252.2 340.7 L242.2 338.9 L236 341.1 L232.8 340.3 L223.2 343 L212.8 343.3 L206.5 338.7 L201.3 337.8 L195.6 334.3 L195.1 331.8 L185.2 329.2 L183.8 329.6 L180.6 327.4 L179.2 327.9 L178.7 326.5 L175.7 328.7 L175 327.7 L173.2 328 L171.9 321.2 L169.4 319.8 L168.9 316.4 L163.1 316.4 L159.6 315.5 L156.6 313.4 L155.2 316 L153.8 336.4 L155 340 L151.9 345.7 L152.6 347.2 L153.4 346.8 L162.2 350.7 L166.1 358 L162.2 366.4 L168.6 375.7 L168.7 378.3 L170.6 379.7 L170 400.1 L132.3 405 Z' },
  { id: 'osnovianskyi', label: "Основ'янський", count: 14, d: "M317 638 L318.7 637.6 L315.5 635.6 L312.5 630.8 L313.1 619.9 L316 611.2 L320.2 606.4 L332 596.8 L335.4 591.6 L332.3 586.6 L332.9 583.2 L339.6 581.4 L342.6 578.1 L346.5 576.8 L347.1 575.7 L347.1 574.2 L345.1 571.7 L338.6 567.5 L334.7 562.3 L334.2 554.4 L335 552.5 L343.6 548.2 L357.4 531.6 L362.9 527.1 L376.4 512.1 L397.2 497.2 L397.1 491.3 L391.8 485.4 L373.9 476.6 L376.4 469.3 L375.7 449.1 L373.6 442.8 L378.6 428 L380.8 426.6 L382.3 423.3 L382.3 422.6 L376.4 421.3 L383.6 414.4 L384.7 410.3 L386.5 410.4 L387.8 413.5 L391.9 413.6 L396.9 411.1 L397 406.2 L412.9 410.2 L420.2 407.7 L434.8 407.1 L443.9 404.2 L460.2 403 L463.8 403.5 L465.9 405.2 L434.5 446.3 L442.5 452.7 L452.1 464.5 L454.2 469.3 L452.7 493.1 L455.6 531.9 L455.8 561.1 L459.6 599.5 L461.1 603.9 L489 654.7 L521.6 752.6 L523.1 752.1 L534.8 763 L541.7 765.2 L541.1 767.9 L525.4 764.6 L523.8 762.9 L508 769.4 L504.8 767.1 L491.2 768.7 L488.5 767.7 L482.3 758.1 L480.1 757.8 L480.1 756.2 L477.7 756.1 L472.5 752.2 L463.7 753.4 L463.3 755.2 L460.8 756.4 L459 755.1 L457.9 755.4 L456.5 756.5 L454.7 761.4 L453.8 760.8 L453 761.9 L456.7 764.1 L451.9 767.9 L450 764.7 L449.6 765.6 L445.4 764.7 L444.7 766.1 L435.2 767.6 L434.4 769.1 L435.2 770.6 L434 772.8 L432 773.3 L432.7 777.1 L432.1 780 L424.8 779.5 L424.1 776.2 L417.2 777.3 L409.8 767.1 L407.4 752 L402.8 740.1 L393.8 742.1 L379.1 755.7 L375.1 752 L367.2 747.8 L365.5 745.5 L360.1 745.1 L355.3 738.4 L352.4 737.8 L352.7 730.6 L351.9 727 L352.8 716.9 L352.1 716.2 L353 714.7 L353 708.8 L358.1 704.9 L358.6 700.1 L357.6 699.3 L360 691.5 L364.8 685 L364 681 L356.6 674.4 L353.6 668.1 L346.1 668.3 L337.1 666.6 L337.3 660.3 L335 659 L335 655.3 L334.1 655.6 L333 652.7 L323.6 640 L317 638 Z" },
  { id: 'nemyshlianskyi', label: 'Немишлянський', count: 11, d: 'M539.3 462.1 L541.3 463.4 L530.3 507.4 L526.2 506.4 L525.8 508.3 L517.6 506 L517.4 507.9 L515 507.3 L514.5 509 L530.8 515.4 L536.3 523.5 L535.4 529.4 L533.2 531.7 L511.8 534.9 L513.2 539.6 L501.9 543.1 L502.1 552.5 L510.2 552.4 L545.9 534.8 L546.3 527.9 L550.1 512.9 L560.1 514.8 L606.5 528 L599.9 550.6 L601.2 565.1 L602.3 567.5 L601.5 568.7 L604.4 575.3 L547.8 587.4 L547.8 588.6 L552.6 592.3 L566.4 607.3 L558.2 616.1 L559 618.6 L562.2 618.8 L562.2 623.8 L565.2 624.6 L561.9 628.6 L562.2 631.5 L564.6 633 L566 635.3 L569.8 635.9 L570.8 635.2 L571.3 632.8 L570.4 630.5 L573.1 628.4 L580.6 628.2 L583.2 623.3 L587.4 623.4 L588.8 626.2 L594.1 631.7 L622.1 648 L640.3 622.1 L633 621.3 L621.4 617.4 L610.5 616.5 L609.1 613.4 L600.3 602.6 L622.4 589.6 L618.1 584.9 L620.2 581.8 L628 580.2 L631.8 580.9 L637 578.7 L644.8 577.4 L650.2 573.8 L653.4 574 L656.3 570.5 L659.9 569.1 L660 567.1 L662.5 567 L663.2 563.7 L665.1 562.6 L665.9 559.4 L666.5 554.9 L664.9 550.4 L670.9 524.9 L672.3 522.1 L679.4 525.5 L693.9 498.7 L697.1 497.1 L706.6 478.4 L705.5 469.7 L700.2 458.2 L699 452 L701.8 450.9 L713.9 450.9 L735 448.3 L753.4 449.8 L762.8 448.7 L775.8 443.7 L802.2 426.7 L782.7 355.4 L778.8 345.1 L775.3 338.4 L762.9 346.7 L748.3 359.3 L727.9 368.7 L706.8 382.1 L687 398.3 L680.5 401.2 L629.1 411.3 L613 417.2 L607.2 418.4 L594.6 417.5 L568 411.6 L563.9 453.5 L561.4 464.7 L549.4 448.4 L543.4 446.1 L538.6 457.2 L540.9 458.2 L539.3 462.1 Z' },
  { id: 'novobavarskyi', label: 'Новобаварський', count: 9, d: 'M174.1 510.2 L175.2 501.9 L177.2 498.5 L180.4 495.8 L186.1 493.5 L195.7 492.2 L201.5 489.8 L275.3 436.8 L303.7 421.8 L320.1 418.1 L384.7 410.3 L383.6 414.4 L376.4 421.3 L382.3 422.6 L382.3 423.3 L380.8 426.6 L378.6 428 L373.6 442.8 L375.7 449.1 L376.4 469.3 L373.9 476.6 L391.8 485.4 L397.1 491.3 L397.2 497.2 L376.4 512.1 L362.9 527.1 L357.4 531.6 L343.6 548.2 L335 552.5 L334.2 554.4 L334.7 562.3 L338.6 567.5 L345.1 571.7 L347.1 574.2 L347.1 575.7 L346.5 576.8 L342.6 578.1 L339.6 581.4 L332.9 583.2 L332.3 586.6 L335.4 591.6 L332 596.8 L320.2 606.4 L316 611.2 L313.1 619.9 L312.5 630.8 L315.5 635.6 L318.7 637.6 L312.1 637.2 L311.2 638.2 L309 636.8 L303.8 636.9 L296 639.5 L294.6 638.7 L292 640.2 L292.7 637.4 L282.5 638.9 L273.8 637.1 L263.8 647.6 L250.8 650.7 L246.7 648.7 L246.6 639.7 L249.4 639.8 L252.2 633.2 L261.5 622.1 L262.5 614.8 L260.6 612.8 L251.4 609.7 L244.1 608.6 L240 608.9 L238.4 610.9 L239.4 614.2 L236.6 616.4 L237.6 618.2 L234 620.6 L234 613.9 L230.5 614 L229.9 612.3 L225.2 612.3 L225.1 613.1 L218 610.7 L217.1 611.2 L214.1 613.3 L212.3 617.1 L214.3 623.6 L216.7 626.4 L214.8 627.8 L209.2 626 L209.3 625.1 L206.7 623 L200.6 630.3 L195.8 630.3 L194.5 626.5 L182.3 629.6 L182.5 630.6 L177.2 632.9 L176.4 630.5 L175.4 631 L174.8 621.3 L185.2 572.5 L180.4 570.6 L178.2 552.5 L177.4 548.6 L176.4 547.9 L179.7 541.2 L177.9 539.1 L179.2 537.1 L175.7 532.5 L170.6 532.4 L169.6 531 L170.5 530.2 L169.8 527.8 L172.2 527.5 L170.6 517 L171.4 516.8 L171.9 511.7 L184.2 513.5 L185 512 L174.1 510.2 Z' },
  { id: 'industrialnyi', label: 'Індустріальний', count: 13, d: 'M640.3 622.1 L661.9 605.9 L666.4 597.9 L673.8 601.6 L693.2 619.8 L695.4 621.1 L696.4 620.1 L695.9 623.4 L697 631.4 L700 638.6 L714.7 653.4 L714.8 654.9 L704.5 663.6 L715.7 679.1 L724.4 677.4 L725.2 680.3 L729.6 679 L732.4 676.5 L744 682.8 L745.7 688 L731.1 702.6 L740.8 711.9 L755.3 697.3 L771.8 713.8 L780.5 708.1 L798.2 702.7 L818.1 713.3 L821.6 716.2 L822.1 714.4 L823.2 714.4 L828.1 700.5 L827.5 700.2 L828.5 697.3 L827.4 696.9 L828.2 694.4 L830.7 693.3 L859 690.5 L865.3 691.7 L867.2 685.9 L872.3 684.9 L871.9 680.8 L875.1 681.7 L877.7 680.1 L877.7 677.1 L874.8 674.8 L870.6 658.8 L869.3 657.7 L867.2 646.9 L868.7 644.6 L867.8 641.9 L864.8 639.6 L864.1 633.6 L865.6 630.8 L867.5 621.7 L871.3 620.8 L873.2 617 L856.5 605.8 L841.7 598.6 L837.1 594.2 L839.7 592.5 L836.5 584.8 L838.7 574.7 L838.7 568.2 L837 568.3 L835.5 550.6 L826 511 L802.6 426.3 L780.4 441.2 L767.2 447.8 L756 449.9 L735 448.5 L713.9 451 L701.8 450.9 L699 452 L700.2 458.2 L705.5 469.7 L706.6 478.4 L697.1 497.1 L693.9 498.7 L679.4 525.5 L672.3 522.1 L670.9 524.9 L664.9 550.4 L666.5 554.9 L665.9 559.4 L665.1 562.6 L663.2 563.7 L662.5 567 L660 567.1 L659.9 569.1 L656.3 570.5 L653.4 574 L650.2 573.8 L644.8 577.4 L637 578.7 L631.8 580.9 L628 580.2 L620.2 581.8 L618.1 584.9 L622.4 589.6 L600.3 602.6 L609.1 613.4 L610.5 616.5 L621.4 617.4 L633 621.3 L640.3 622.1 Z' },
  { id: 'moskovskyi', label: 'Салтівський', count: 14, d: 'M415.2 409.4 L414.4 403.1 L418.3 399.1 L427.6 394.5 L441.3 392.1 L444.7 389.7 L447.6 383.2 L450.9 378.9 L463.6 372.6 L475.6 372.3 L481.9 374.4 L492.8 396.9 L519.8 383.1 L542.3 369.7 L546 370.1 L550.8 372.6 L603.1 320.3 L641.2 248.5 L691.6 267 L694.2 266.7 L718.4 297.1 L673.6 335.8 L676 337.9 L666.5 346.4 L687.1 358.6 L689.8 361.5 L670.9 370.6 L671.4 373 L674.3 377.4 L693.7 390.4 L694.3 392.6 L687 398.2 L680.5 401.2 L629.1 411.3 L613 417.2 L607.2 418.4 L594.6 417.5 L568 411.6 L563.9 453.5 L561.4 464.7 L551.2 450.3 L548.5 447.9 L543.4 446.1 L538.6 457.2 L540.9 458.2 L539.3 462.1 L508.1 440.6 L484.6 419.1 L458.4 414.9 L465.9 405.2 L463.3 403.3 L443.9 404.2 L434.8 407.1 L420.2 407.7 L415.2 409.4 Z' },
];

const CEX = { cx: 393.1, cy: 381.9 };

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateDots(n: number) {
  const rand = mulberry32(42);
  const dots: Array<{ x: number; y: number; premium: boolean }> = [];
  for (let i = 0; i < n; i++) {
    const u1 = Math.max(rand(), 1e-6);
    const u2 = rand();
    const r = Math.sqrt(-2 * Math.log(u1)) * 160;
    const theta = 2 * Math.PI * u2;
    const x = CEX.cx + r * Math.cos(theta);
    const y = CEX.cy + r * Math.sin(theta);
    dots.push({
      x: Number(Math.max(110, Math.min(890, x)).toFixed(3)),
      y: Number(Math.max(80, Math.min(770, y)).toFixed(3)),
      premium: false,
    });
  }
  // 8 premium ringed dots
  [11, 27, 49, 68, 85, 102, 119, 131].forEach((idx) => {
    if (dots[idx]) dots[idx].premium = true;
  });
  return dots;
}

// 8-point star path (24x24 viewBox)
const STAR_PATH = 'M 12 0 L 13.913 7.381 L 20.485 3.515 L 16.619 10.087 L 24 12 L 16.619 13.913 L 20.485 20.485 L 13.913 16.619 L 12 24 L 10.087 16.619 L 3.515 20.485 L 7.381 13.913 L 0 12 L 7.381 10.087 L 3.515 3.515 L 10.087 7.381 Z';

function PhoneSvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F6F0E6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.92V20a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3.08a2 2 0 0 1 2 1.72c.12.96.34 1.9.65 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.31 1.85.53 2.81.65a2 2 0 0 1 1.72 2.08z" />
    </svg>
  );
}
function ShieldSvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F6F0E6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9,12 11,14 15,10" />
    </svg>
  );
}
function RefreshSvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F6F0E6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M23 4v6h-6" />
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
    </svg>
  );
}

const PROMISES = [
  {
    t: '±15 хвилин у ваше вікно',
    d: 'Сергій телефонує за 20 хв до приїзду, щоб ви встигли підготувати вітрину.',
    Icon: PhoneSvg,
  },
  {
    t: '30 днів без ризику',
    d: 'Не зайшов десерт у вашій локації? Повертаємо повну вартість, без зайвих питань.',
    Icon: ShieldSvg,
  },
  {
    t: 'Битий товар — наша провина',
    d: 'Іноді буває — асфальт у Харкові не Швейцарія. Заміна наступним рейсом.',
    Icon: RefreshSvg,
  },
];

export function MapAtlas() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredDistrict, setHoveredDistrict] = useState<string | null>(null);
  const [pulseDot, setPulseDot] = useState<number | null>(null);
  const dots = useMemo(() => generateDots(137), []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Sub-anim: random dot pulses every 5s
  useEffect(() => {
    if (!visible) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const interval = setInterval(() => {
      const idx = Math.floor(Math.random() * dots.length);
      setPulseDot(idx);
      setTimeout(() => setPulseDot(null), 800);
    }, 5000);
    return () => clearInterval(interval);
  }, [visible, dots.length]);

  const SERIF = 'var(--font-display), Fraunces, Playfair Display, Georgia, serif';
  const MONO  = 'var(--font-mono), Menlo, Monaco, Consolas, monospace';

  return (
    <section
      id="delivery-map"
      className="bg-cream relative overflow-hidden"
      style={{ paddingBlock: 'clamp(40px, 5vw, 64px)', paddingInline: 'clamp(16px, 2vw, 32px)' }}
    >
      <div
        ref={rootRef}
        data-visible={visible}
        className="atlas-island atlas-island--journal delivery-island"
        style={{
          position: 'relative',
          maxWidth: 1200,
          margin: '0 auto',
          background: 'var(--bg-mocha)',
          borderRadius: 'clamp(16px, 2vw, 24px)',
          padding: 'clamp(40px, 5vw, 64px) clamp(20px, 3vw, 48px)',
          overflow: 'hidden',
          ['--ink' as never]: 'var(--text-on-dark)',
          ['--muted' as never]: 'var(--text-muted-on-dark)',
          ['--gold' as never]: 'var(--accent-caramel)',
          ['--line' as never]: 'rgba(246,240,230,0.18)',
        }}
      >
        {/* Two tech labels only */}
        <span className="tech-label tech-label--tl" aria-hidden>
          ✦ АТЛАС · 49.99°N 36.23°E
        </span>
        <span className="tech-label tech-label--br" aria-hidden>
          СІМ РОКІВ МАРШРУТУ
        </span>

        {/* HEADER */}
        <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 72px', position: 'relative', zIndex: 2 }}>
          <p
            style={{
              fontFamily: MONO,
              fontSize: 12,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--accent-caramel)',
              fontWeight: 600,
              marginBottom: 24,
            }}
          >
            <span aria-hidden style={{ marginRight: 8 }}>✦</span>
            АТЛАС MOCCO · ХАРКІВ
          </p>
          <h2
            style={{
              fontFamily: SERIF,
              fontWeight: 500,
              letterSpacing: '-0.022em',
              lineHeight: 1.05,
              fontSize: 'clamp(28px, 4vw, 52px)',
              color: 'var(--text-on-dark)',
              margin: '0 0 32px',
            }}
          >
            Сто тридцять сім адрес.{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--accent-caramel)', fontWeight: 500 }}>
              Кожна — на пам&apos;ять
            </em>
            .
          </h2>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.65,
              color: 'rgba(246,240,230,0.75)',
              maxWidth: 580,
              margin: '0 auto',
              fontWeight: 400,
            }}
          >
            Сім років возимо одним маршрутом. Знаємо, у якому під&apos;їзді стоїть
            холодильник, де треба заходити з двору, де вітається така-то такса.
            Від цеху до вашої вітрини — максимум чотири години.
          </p>
        </div>

        {/* MAIN — Grid 3fr/2fr (map + promise) */}
        <div className="atlas-spread">
          {/* LEFT — MAP SCENE */}
          <div className="atlas-mapwrap">
            <svg
              viewBox="0 0 1000 800"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="Карта Харкова — 9 районів, 137 партнерів, цех Mocco"
              className="atlas-map-svg"
            >
              {/* 3 concentric range rings */}
              <g className="atlas-rings-j">
                <circle cx={CEX.cx} cy={CEX.cy} r="300" fill="none" stroke="rgba(184,129,75,0.18)" strokeWidth="1" />
                <circle cx={CEX.cx} cy={CEX.cy} r="550" fill="none" stroke="rgba(184,129,75,0.14)" strokeWidth="1" />
                <circle cx={CEX.cx} cy={CEX.cy} r="850" fill="none" stroke="rgba(184,129,75,0.10)" strokeWidth="1" />
              </g>

              {/* District paths — solid */}
              <g className="atlas-districts-j">
                {PATHS.map((p, i) => {
                  const active = hoveredDistrict === p.id;
                  return (
                    <path
                      key={p.id}
                      d={p.d}
                      data-region={p.id}
                      className="atlas-district-j"
                      style={{ ['--draw-delay' as never]: `${0.5 + i * 0.1}s`, cursor: 'pointer' } as React.CSSProperties}
                      fill={active ? 'rgba(184,129,75,0.22)' : 'rgba(184,129,75,0.06)'}
                      stroke={active ? 'rgba(184,129,75,1)' : 'rgba(184,129,75,0.85)'}
                      strokeWidth={active ? 2 : 1.5}
                      onMouseEnter={() => setHoveredDistrict(p.id)}
                      onMouseLeave={() => setHoveredDistrict((h) => (h === p.id ? null : h))}
                      aria-label={`${p.label} · ${p.count} партнерів`}
                    />
                  );
                })}
              </g>

              {/* 137 dots — solid bright */}
              <g className="atlas-dots-j">
                {dots.map((d, i) => {
                  const isPulse = pulseDot === i;
                  return (
                    <g
                      key={i}
                      className="atlas-dot-wrap-j"
                      style={{ ['--dot-delay' as never]: `${1.0 + i * 0.006}s` } as React.CSSProperties}
                    >
                      {d.premium && (
                        <circle cx={d.x} cy={d.y} r="7" fill="none" stroke="rgba(184,129,75,0.40)" strokeWidth="1" />
                      )}
                      <circle
                        cx={d.x}
                        cy={d.y}
                        r={isPulse ? 4.5 : 2.8}
                        fill="#B8814B"
                        style={{
                          transition: 'r 300ms ease-out',
                          filter: isPulse ? 'drop-shadow(0 0 4px rgba(184,129,75,0.7))' : 'none',
                        }}
                      />
                    </g>
                  );
                })}
              </g>

              {/* Cex marker — 8-point star + 2 pulse rings */}
              <g className="atlas-cex-j" transform={`translate(${CEX.cx - 12} ${CEX.cy - 12})`}>
                <circle cx="12" cy="12" r="28" fill="none" stroke="rgba(184,129,75,0.20)" strokeWidth="1" className="atlas-cex-ring2" />
                <circle cx="12" cy="12" r="18" fill="none" stroke="rgba(184,129,75,0.40)" strokeWidth="1.5" className="atlas-cex-pulse-j" />
                <path d={STAR_PATH} fill="rgba(184,129,75,1)" />
                <text
                  x="36"
                  y="6"
                  style={{
                    fontFamily: MONO,
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    fill: 'rgba(184,129,75,1)',
                  }}
                >
                  ЦЕХ MOCCO
                </text>
                <text
                  x="36"
                  y="20"
                  style={{
                    fontFamily: SERIF,
                    fontSize: 11,
                    fontStyle: 'italic',
                    fill: 'rgba(246,240,230,0.55)',
                  }}
                >
                  пров. Ярмарковий
                </text>
              </g>
            </svg>

            <p className="atlas-mapwrap-caption">
              кожна крапка — кав&apos;ярня, для якої ми пекли цього тижня
            </p>
          </div>

          {/* RIGHT — PROMISE CARD (white on dark) */}
          <div className="atlas-promise-j">
            <p
              style={{
                fontFamily: MONO,
                fontSize: 11,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--accent-caramel)',
                fontWeight: 700,
                margin: '0 0 24px',
              }}
            >
              <span aria-hidden style={{ marginRight: 6 }}>✦</span>
              ОБІЦЯЄМО У ДОГОВОРІ
            </p>
            <h3
              style={{
                fontFamily: SERIF,
                fontWeight: 600,
                fontSize: 24,
                lineHeight: 1.2,
                color: 'var(--text-on-light)',
                margin: '0 0 32px',
              }}
            >
              Що ми пишемо у договорі
            </h3>

            <span aria-hidden className="atlas-promise-divider" />

            <ul className="atlas-promise-list">
              {PROMISES.map((p) => {
                const I = p.Icon;
                return (
                  <li key={p.t}>
                    <span aria-hidden className="atlas-promise-icon">
                      <I />
                    </span>
                    <div>
                      <p className="atlas-promise-title">{p.t}</p>
                      <p className="atlas-promise-desc">{p.d}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <span aria-hidden className="atlas-promise-divider" style={{ marginTop: 32, marginBottom: 24 }} />

            <a href="#manager" className="btn-primary atlas-cta-j">
              Перевірити мою адресу →
            </a>
            <p
              style={{
                fontFamily: SERIF,
                fontStyle: 'italic',
                fontSize: 13,
                color: 'rgba(42,29,20,0.55)',
                textAlign: 'center',
                margin: '12px 0 0',
              }}
            >
              Маршрут проходить повз ~85% адрес у межах Харкова
            </p>
          </div>
        </div>

        {/* COVERAGE STATS — horizontal ribbon */}
        <div className="atlas-stats-row">
          <div className="atlas-stat-j">
            <p className="atlas-stat-num-j"><CountUp end={137} duration={1.2} /></p>
            <p className="atlas-stat-cap-j">ПАРТНЕРІВ</p>
          </div>
          <div className="atlas-stat-j">
            <p className="atlas-stat-num-j"><CountUp end={9} duration={1.2} /></p>
            <p className="atlas-stat-cap-j">РАЙОНІВ ХАРКОВА</p>
          </div>
          <div className="atlas-stat-j">
            <p className="atlas-stat-num-j">
              <CountUp end={70} duration={1.2} />
              <span style={{ fontSize: 24, fontWeight: 500, color: 'rgba(184,129,75,0.7)', marginLeft: 6 }}>км</span>
            </p>
            <p className="atlas-stat-cap-j">КМ РАДІУС</p>
          </div>
          <div className="atlas-stat-j">
            <p className="atlas-stat-num-j">
              <CountUp end={4} duration={1.2} />
              <span style={{ fontSize: 24, fontWeight: 500, color: 'rgba(184,129,75,0.7)', marginLeft: 6 }}>год</span>
            </p>
            <p className="atlas-stat-cap-j">МАКС. У ДОРОЗІ</p>
          </div>
        </div>

        {/* DISTRICTS PILLS */}
        <div className="atlas-pills-wrap">
          <p
            style={{
              fontFamily: MONO,
              fontSize: 11,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--accent-caramel)',
              fontWeight: 600,
              textAlign: 'center',
              marginBottom: 24,
            }}
          >
            <span aria-hidden style={{ marginRight: 6 }}>✦</span>
            ДЕВ&apos;ЯТЬ РАЙОНІВ ХАРКОВА
          </p>
          <div className="atlas-pills-j">
            {PATHS.map((p, i) => {
              const active = hoveredDistrict === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onMouseEnter={() => setHoveredDistrict(p.id)}
                  onMouseLeave={() => setHoveredDistrict((h) => (h === p.id ? null : h))}
                  onFocus={() => setHoveredDistrict(p.id)}
                  onBlur={() => setHoveredDistrict((h) => (h === p.id ? null : h))}
                  className="atlas-pill-j"
                  data-active={active}
                  style={{ ['--pill-delay' as never]: `${2.5 + i * 0.04}s` } as React.CSSProperties}
                >
                  <span aria-hidden className="atlas-pill-dot-j" />
                  <span className="atlas-pill-label-j">{p.label}</span>
                  <span className="atlas-pill-sep" aria-hidden>·</span>
                  <span className="atlas-pill-count-j">{p.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* FOOTER */}
        <div style={{ marginTop: 56, textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <p style={{ fontSize: 16, color: 'var(--accent-caramel)', opacity: 0.6, margin: '0 0 16px', fontFamily: SERIF }}>
            ✦
          </p>
          <p
            style={{
              fontFamily: SERIF,
              fontStyle: 'italic',
              fontSize: 16,
              color: 'rgba(246,240,230,0.60)',
              margin: 0,
              lineHeight: 1.5,
            }}
          >
            ця карта — не дизайн, а сім років маршруту
          </p>
        </div>
      </div>
    </section>
  );
}
