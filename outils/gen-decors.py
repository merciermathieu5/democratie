#!/usr/bin/env python3
# Générateur des décors de scène (1200×750), même vocabulaire visuel que
# decor-agora.svg : formes plates, ciel en dégradé, bande de sol à y=600.
# Le personnage occupe la gauche, la bulle le haut droit, la vignette le bas
# droit : les éléments-clés restent donc au centre / centre-gauche.
# Usage : python3 gen-decors.py export ../assets/img
import os, sys, math

# --- palette commune (empruntée aux assets existants) ---
ENCRE="#3A2E26"
CIEL_H="#BFD9E2"; CIEL_B="#E8F0EE"
COLLINE1="#C9D3BE"; COLLINE2="#BAC6AB"
SOL="#E7DBC2"; SOL_TRAIT="#D3C5A6"; DALLE="#D6C9AA"
MARBRE="#EDE6D4"; MARBRE_O="#CBBF9E"; MARBRE_CL="#F3EEE0"
ROC="#D8CBAE"; ROC_O="#C9BB9A"
MER="#7FB6C4"; MER_CL="#BFE0EA"; MER_TRAIT="#5C97AB"
BOIS="#7A5733"; BOIS_F="#5E3D1C"; BOIS_CL="#B0843A"
TERRE_CUITE="#C66A38"; TERRE_CUITE_O="#9A4F28"; TERRE_CUITE_CL="#D98A55"
PEAU="#E8B68C"
OLIVE_F="#8FA07A"; OLIVE_T="#9C7B4E"
MUR="#D9C79A"; MUR_O="#A6905E"; MUR_F="#CBB68A"
FUMEE="#B8AFA0"

def entete():
    return ('<svg width="1200" height="750" viewBox="0 0 1200 750" '
            'xmlns="http://www.w3.org/2000/svg">\n'
            '<defs><linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1">\n'
            f'<stop offset="0" stop-color="{CIEL_H}"/><stop offset="1" stop-color="{CIEL_B}"/></linearGradient></defs>\n'
            '<rect width="1200" height="750" fill="url(#ciel)"/>\n')

def sol_dalle(y=600, teinte=SOL, trait=SOL_TRAIT, dalle=DALLE):
    s=f'<rect x="0" y="{y}" width="1200" height="{750-y}" fill="{teinte}"/>\n'
    s+=f'<path d="M0 {y} H1200" stroke="{trait}" stroke-width="3"/>\n'
    for x in range(0,1200,120):
        s+=f'<path d="M{x} {y} L{x-30} 750" stroke="{dalle}" stroke-width="2" fill="none"/>\n'
    return s

def collines():
    return (f'<path d="M0 470 Q300 410 620 460 T1200 450 V620 H0 Z" fill="{COLLINE1}"/>\n'
            f'<path d="M0 520 Q360 470 760 510 T1200 500 V620 H0 Z" fill="{COLLINE2}" opacity="0.8"/>\n')

def olivier(x, y, e=1.0):
    return (f'<path d="M{x} {y} q{6*e} {-34*e} {-4*e} {-58*e}" fill="none" stroke="{OLIVE_T}" stroke-width="{9*e}" stroke-linecap="round"/>\n'
            f'<ellipse cx="{x-10*e}" cy="{y-70*e}" rx="{34*e}" ry="{22*e}" fill="{OLIVE_F}"/>\n'
            f'<ellipse cx="{x+16*e}" cy="{y-58*e}" rx="{26*e}" ry="{17*e}" fill="{OLIVE_F}" opacity="0.9"/>\n')

def silhouette(x, y, e=1.0, teinte=PEAU):
    # petit citoyen stylisé, de dos (tête + himation)
    return (f'<circle cx="{x}" cy="{y-26*e}" r="{9*e}" fill="{teinte}" stroke="{ENCRE}" stroke-width="1.5"/>\n'
            f'<path d="M{x-11*e} {y} q{11*e} {-16*e} {22*e} 0 Z" fill="#F0E8D8" stroke="{MARBRE_O}" stroke-width="1.5"/>\n')

def temple(x, y, w, h, ncol):
    pas=w/ncol; s=f'<g fill="{MARBRE}" stroke="{MARBRE_O}" stroke-width="2">\n'
    s+=f'<path d="M{x} {y} L{x+w/2} {y-h*0.32} L{x+w} {y} Z"/>\n'
    s+=f'<rect x="{x}" y="{y}" width="{w}" height="{h*0.10}"/>\n'
    for i in range(ncol):
        cx=x+i*pas+pas*0.22
        s+=f'<rect x="{cx:.0f}" y="{y+h*0.10:.0f}" width="{pas*0.42:.0f}" height="{h*0.62:.0f}"/>\n'
    s+=f'<rect x="{x-6}" y="{y+h*0.72:.0f}" width="{w+12}" height="{h*0.10:.0f}"/>\n</g>\n'
    return s

# ------------------------------------------------------------------ décors
def campagne():
    s=entete()
    s+=(f'<path d="M0 430 Q260 360 560 420 T1200 410 V620 H0 Z" fill="{COLLINE1}"/>\n'
        f'<path d="M0 500 Q340 440 740 490 T1200 480 V620 H0 Z" fill="{COLLINE2}" opacity="0.85"/>\n')
    # champs en pente (bandes cultivées)
    for i,yy in enumerate(range(506, 600, 18)):
        t = "#D5CBA0" if i%2==0 else "#C8BD90"
        s+=f'<path d="M420 {yy} Q800 {yy-26} 1200 {yy-8} L1200 {yy+12} Q800 {yy-6} 420 {yy+18} Z" fill="{t}" opacity="0.85"/>\n'
    # petite ferme au centre-gauche haut
    s+=(f'<rect x="470" y="404" width="120" height="66" fill="{MARBRE_CL}" stroke="{MARBRE_O}" stroke-width="2"/>\n'
        f'<path d="M458 404 L530 368 L602 404 Z" fill="{TERRE_CUITE}" stroke="{TERRE_CUITE_O}" stroke-width="2"/>\n'
        f'<rect x="514" y="432" width="26" height="38" fill="{BOIS}"/>\n')
    s+=olivier(300, 596, 1.5)+olivier(700, 588, 1.1)+olivier(1050, 592, 1.4)
    # amphores et gerbe au sol, hors zone vignette
    s+=(f'<path d="M636 700 C630 722 633 736 648 748 C663 736 666 722 660 700 Z" fill="{TERRE_CUITE}" stroke="{TERRE_CUITE_O}" stroke-width="2.5"/>\n'
        f'<ellipse cx="648" cy="700" rx="10" ry="3.4" fill="{TERRE_CUITE_CL}" stroke="{TERRE_CUITE_O}" stroke-width="2"/>\n')
    s+=sol_dalle(620, "#DCCFA8", "#C4B48A", "#CDBF96").replace('L','L')  # sol de terre battue
    return s+'</svg>'

def pnyx():
    s=entete()+collines()
    # l'Acropole au loin, à droite du centre (sous la bulle mais pâle)
    s+=(f'<path d="M760 470 L860 412 L1030 412 L1120 470 Z" fill="{ROC}" opacity="0.9"/>\n')
    s+=temple(880, 412, 130, 58, 5)
    # la tribune de l'orateur (le béma), pierre massive au centre
    s+=(f'<path d="M470 600 L510 470 L760 470 L800 600 Z" fill="{ROC}" stroke="{ROC_O}" stroke-width="3"/>\n'
        f'<rect x="540" y="440" width="190" height="34" fill="{MARBRE_CL}" stroke="{MARBRE_O}" stroke-width="2.5"/>\n'
        f'<path d="M556 474 L548 600 M636 474 L634 600 M716 474 L722 600" stroke="{ROC_O}" stroke-width="2.5" fill="none"/>\n'
        # escalier taillé à gauche de la tribune
        f'<path d="M470 600 L510 470 L540 470 L540 496 L528 496 L528 522 L516 522 L516 548 L504 548 L504 574 L492 574 L492 600 Z" fill="{ROC_O}" opacity="0.55"/>\n')
    # la foule des citoyens assis (l'ecclésia), rangées vers la droite
    for r,(y,e,n,x0) in enumerate([(560,0.95,7,560),(586,1.05,8,520),(614,1.15,8,500)]):
        for k in range(n):
            s+=silhouette(x0+k*88+ (17 if r%2 else 0), y, e)
    s+=sol_dalle(628)
    return s+'</svg>'

def port():
    s=entete()
    # mer au fond, môle de pierre, entrepôts
    s+=f'<rect x="0" y="418" width="1200" height="182" fill="{MER}"/>\n'
    s+=f'<rect x="0" y="418" width="1200" height="24" fill="{MER_CL}" opacity="0.5"/>\n'
    for yy in (452, 492, 536, 576):
        s+=f'<path d="M0 {yy} q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" fill="none" stroke="{MER_TRAIT}" stroke-width="2.5" opacity="0.7"/>\n'
    # entrepôt à toit de tuiles, centre-gauche
    s+=(f'<rect x="330" y="360" width="230" height="76" fill="{MARBRE_CL}" stroke="{MARBRE_O}" stroke-width="2"/>\n'
        f'<path d="M316 360 L445 322 L574 360 Z" fill="{TERRE_CUITE}" stroke="{TERRE_CUITE_O}" stroke-width="2"/>\n'
        f'<rect x="356" y="384" width="30" height="52" fill="{BOIS}"/><rect x="474" y="384" width="30" height="52" fill="{BOIS}"/>\n')
    # trière à quai (coque, rangée d'avirons, œil de proue), au centre
    s+=(f'<path d="M600 560 Q594 512 640 508 L960 508 Q1008 512 1000 560 Z" fill="#8A5A2B" stroke="{BOIS_F}" stroke-width="4"/>\n'
        f'<path d="M994 514 Q1052 494 1032 438 Q1024 468 1002 480" fill="none" stroke="{BOIS_F}" stroke-width="8" stroke-linecap="round"/>\n'
        f'<path d="M604 540 L556 560 L604 560 Z" fill="{BOIS_CL}" stroke="{BOIS_F}" stroke-width="3"/>\n'
        f'<circle cx="636" cy="532" r="11" fill="#fff" stroke="{ENCRE}" stroke-width="2.5"/><circle cx="633" cy="532" r="4.5" fill="#1C5D7A"/>\n'
        f'<rect x="792" y="418" width="8" height="92" fill="{BOIS_F}"/>\n')
    for k in range(9):
        x=652+k*36
        s+=f'<path d="M{x} 560 L{x-13} 596" stroke="{BOIS_F}" stroke-width="4" stroke-linecap="round"/>\n'
    # quai de pierre au premier plan + amphores et ballots
    s+=sol_dalle(600, "#D8CBA8", "#BBAA82", "#C9BA92")
    s+=(f'<path d="M562 686 C555 712 558 728 576 744 C594 728 597 712 590 686 Z" fill="{TERRE_CUITE}" stroke="{TERRE_CUITE_O}" stroke-width="2.5"/>\n'
        f'<path d="M604 694 C598 716 601 730 616 744 C631 730 634 716 628 694 Z" fill="{TERRE_CUITE}" stroke="{TERRE_CUITE_O}" stroke-width="2.5"/>\n'
        f'<path d="M660 744 q-10 -32 22 -32 q32 0 22 32 Z" fill="#C9B083" stroke="{BOIS_F}" stroke-width="2.5"/>\n')
    return s+'</svg>'

def mer():
    s=entete()
    # île au loin (Salamine), pleine mer, flotte de trières
    s+=f'<path d="M60 448 Q220 386 420 440 L420 470 L60 470 Z" fill="{COLLINE2}" opacity="0.9"/>\n'
    s+=f'<rect x="0" y="446" width="1200" height="204" fill="{MER}"/>\n'
    s+=f'<rect x="0" y="446" width="1200" height="26" fill="{MER_CL}" opacity="0.5"/>\n'
    for yy in (486, 528, 572, 612):
        s+=f'<path d="M0 {yy} q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" fill="none" stroke="{MER_TRAIT}" stroke-width="2.5" opacity="0.65"/>\n'
    def triere(x,y,e,voile=True):
        t=(f'<path d="M{x} {y} Q{x-4*e} {y-30*e} {x+26*e} {y-32*e} L{x+190*e} {y-32*e} Q{x+220*e} {y-30*e} {x+214*e} {y} Z" fill="#8A5A2B" stroke="{BOIS_F}" stroke-width="{3*e}"/>\n'
           f'<path d="M{x+210*e} {y-28*e} Q{x+244*e} {y-40*e} {x+232*e} {y-72*e} Q{x+227*e} {y-52*e} {x+212*e} {y-46*e}" fill="none" stroke="{BOIS_F}" stroke-width="{5*e}" stroke-linecap="round"/>\n'
           f'<path d="M{x+4*e} {y-20*e} L{x-26*e} {y} L{x+4*e} {y} Z" fill="{BOIS_CL}" stroke="{BOIS_F}" stroke-width="{2.4*e}"/>\n'
           f'<circle cx="{x+22*e}" cy="{y-17*e}" r="{7*e}" fill="#fff" stroke="{ENCRE}" stroke-width="{1.8*e}"/><circle cx="{x+20*e}" cy="{y-17*e}" r="{3*e}" fill="#1C5D7A"/>\n')
        if voile:
            t+=(f'<rect x="{x+102*e}" y="{y-116*e}" width="{5*e}" height="{86*e}" fill="{BOIS_F}"/>\n'
                f'<path d="M{x+62*e} {y-108*e} L{x+148*e} {y-108*e} L{x+142*e} {y-62*e} L{x+68*e} {y-62*e} Z" fill="#F0E8D8" stroke="{MARBRE_O}" stroke-width="{1.8*e}"/>\n'
                f'<path d="M{x+80*e} {y-108*e} L{x+79*e} {y-62*e} M{x+104*e} {y-108*e} L{x+104*e} {y-62*e} M{x+126*e} {y-108*e} L{x+127*e} {y-62*e}" stroke="#1C5D7A" stroke-width="{1.6*e}"/>\n')
        for k in range(8):
            xx=x+34*e+k*22*e
            t+=f'<path d="M{xx} {y} L{xx-9*e} {y+22*e}" stroke="{BOIS_F}" stroke-width="{2.6*e}" stroke-linecap="round"/>\n'
        return t
    s+=triere(200, 560, 0.8)
    s+=triere(560, 540, 1.0)
    s+=triere(940, 578, 0.7, voile=False)
    # pont de navire au premier plan : le joueur est à bord
    s+=(f'<rect x="0" y="640" width="1200" height="110" fill="{BOIS}"/>\n'
        f'<path d="M0 640 H1200" stroke="{BOIS_F}" stroke-width="4"/>\n')
    for yy in (668, 696, 724):
        s+=f'<path d="M0 {yy} H1200" stroke="{BOIS_F}" stroke-width="1.6" opacity="0.55"/>\n'
    for x in range(90, 1200, 180):
        s+=f'<path d="M{x} 640 V750" stroke="{BOIS_F}" stroke-width="1.6" opacity="0.4"/>\n'
    # bastingage
    s+=(f'<rect x="0" y="622" width="1200" height="10" fill="{BOIS_CL}" stroke="{BOIS_F}" stroke-width="2"/>\n')
    return s+'</svg>'

def chantier():
    s=entete()+collines()
    # rocher de l'Acropole
    s+=(f'<path d="M280 520 L440 380 L860 380 L1010 520 Z" fill="{ROC}"/>\n'
        f'<path d="M280 520 L440 380 L540 380 L400 520 Z" fill="{ROC_O}" opacity="0.6"/>\n')
    # Parthénon en chantier : colonnade montée, fronton absent, échafaudages
    s+=(f'<g fill="{MARBRE}" stroke="{MARBRE_O}" stroke-width="2">\n'
        f'<rect x="470" y="376" width="300" height="14"/>\n')
    for i in range(8):
        s+=f'<rect x="{486+i*36}" y="292" width="18" height="84"/>\n'
    s+=(f'<rect x="466" y="278" width="308" height="14"/>\n</g>\n'
        # tambours de colonnes encore au sol du rocher
        f'<ellipse cx="820" cy="500" rx="26" ry="9" fill="{MARBRE_CL}" stroke="{MARBRE_O}" stroke-width="2"/>\n'
        f'<rect x="794" y="470" width="52" height="30" fill="{MARBRE_CL}" stroke="{MARBRE_O}" stroke-width="2"/>\n'
        f'<ellipse cx="820" cy="470" rx="26" ry="9" fill="{MARBRE}" stroke="{MARBRE_O}" stroke-width="2"/>\n')
    # échafaudage de bois adossé à la colonnade
    s+=(f'<g stroke="{BOIS_F}" stroke-width="6" stroke-linecap="round">\n'
        f'<path d="M452 520 V268 M528 520 V268"/>\n'
        f'<path d="M446 300 H536 M446 356 H536 M446 412 H536 M446 468 H536"/>\n'
        f'<path d="M452 356 L528 300 M452 412 L528 356"/>\n</g>\n')
    # grue à contrepoids (la chèvre), au centre-droit
    s+=(f'<g stroke="{BOIS_F}" stroke-linecap="round">\n'
        f'<path d="M920 600 L980 388 M1040 600 L980 388" stroke-width="9"/>\n'
        f'<path d="M948 512 H1012" stroke-width="6"/>\n'
        f'<path d="M980 388 L900 356" stroke-width="8"/>\n</g>\n'
        f'<path d="M900 356 V430" stroke="{ENCRE}" stroke-width="3"/>\n'
        f'<rect x="878" y="430" width="44" height="30" fill="{MARBRE_CL}" stroke="{MARBRE_O}" stroke-width="2.5"/>\n')
    # blocs de marbre au premier plan (hors zone vignette)
    s+=sol_dalle(600, "#DCCFA8", "#C4B48A", "#CDBF96")
    s+=(f'<rect x="540" y="668" width="96" height="60" fill="{MARBRE_CL}" stroke="{MARBRE_O}" stroke-width="2.5"/>\n'
        f'<rect x="652" y="690" width="76" height="44" fill="{MARBRE}" stroke="{MARBRE_O}" stroke-width="2.5"/>\n'
        f'<path d="M566 668 L566 728 M602 668 L602 728" stroke="{MARBRE_O}" stroke-width="1.6" opacity="0.7"/>\n')
    return s+'</svg>'

def guerre():
    # plaine de bataille : ciel voilé, fumées au loin, armes plantées.
    s=('<svg width="1200" height="750" viewBox="0 0 1200 750" '
       'xmlns="http://www.w3.org/2000/svg">\n'
       '<defs><linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1">\n'
       '<stop offset="0" stop-color="#C7C4B2"/><stop offset="1" stop-color="#E6E0CE"/></linearGradient></defs>\n'
       '<rect width="1200" height="750" fill="url(#ciel)"/>\n')
    # mer au loin (Marathon est près du rivage) + collines sombres
    s+=f'<rect x="820" y="470" width="380" height="60" fill="{MER}" opacity="0.85"/>\n'
    s+=(f'<path d="M0 480 Q300 420 640 470 T1200 460 V620 H0 Z" fill="#B4BCA4"/>\n'
        f'<path d="M0 530 Q360 480 780 520 T1200 512 V620 H0 Z" fill="#A5AE94" opacity="0.85"/>\n')
    # colonnes de fumée
    for x,e in ((360,1.0),(560,0.7),(820,0.85)):
        s+=(f'<path d="M{x} 500 q{-14*e} {-46*e} {8*e} {-84*e} q{22*e} {-38*e} {2*e} {-86*e}" fill="none" stroke="{FUMEE}" stroke-width="{26*e}" stroke-linecap="round" opacity="0.75"/>\n'
            f'<ellipse cx="{x+8*e}" cy="{500-176*e}" rx="{34*e}" ry="{20*e}" fill="{FUMEE}" opacity="0.65"/>\n')
    # palissade du camp, centre-gauche
    s+=f'<g fill="{BOIS}" stroke="{BOIS_F}" stroke-width="2">\n'
    for i in range(9):
        x=430+i*30
        s+=f'<path d="M{x} 600 V500 L{x+13} 486 L{x+26} 500 V600 Z"/>\n'
    s+='</g>\n'
    # lances plantées et boucliers appuyés au premier plan droit
    s+=sol_dalle(600, "#D6C8A2", "#BBAA82", "#C7B68C")
    for x,ang in ((900,-8),(944,5),(986,-4)):
        s+=(f'<g transform="rotate({ang} {x} 700)">'
            f'<path d="M{x} 730 V468" stroke="{BOIS_F}" stroke-width="7" stroke-linecap="round"/>'
            f'<path d="M{x-11} 478 L{x} 434 L{x+11} 478 Z" fill="{BOIS_CL}" stroke="{BOIS_F}" stroke-width="2.5"/></g>\n')
    s+=(f'<circle cx="1060" cy="702" r="44" fill="{TERRE_CUITE}" stroke="{TERRE_CUITE_O}" stroke-width="5"/>\n'
        f'<circle cx="1060" cy="702" r="26" fill="none" stroke="{TERRE_CUITE_O}" stroke-width="3"/>\n'
        f'<path d="M1048 716 L1060 686 L1072 716" fill="none" stroke="#F0E8D8" stroke-width="6" stroke-linejoin="round"/>\n'
        # casque corinthien posé au sol
        f'<path d="M560 726 q-6 -34 26 -38 q34 -4 36 30 l-6 10 h-14 l-6 -12 l-8 12 h-22 Z" fill="{BOIS_CL}" stroke="{BOIS_F}" stroke-width="3"/>\n'
        f'<path d="M586 688 q4 -18 22 -14" fill="none" stroke="{TERRE_CUITE}" stroke-width="7" stroke-linecap="round"/>\n')
    return s+'</svg>'

DECORS={ "campagne":campagne, "pnyx":pnyx, "port":port, "mer":mer,
         "chantier":chantier, "guerre":guerre }

if __name__=="__main__":
    if len(sys.argv)>=2 and sys.argv[1]=="export":
        dest = sys.argv[2] if len(sys.argv)>=3 else "../assets/img"
        os.makedirs(dest, exist_ok=True)
        for nom,fn in DECORS.items():
            p=os.path.join(dest, "decor-"+nom+".svg")
            with open(p,"w",encoding="utf-8") as f: f.write(fn())
            print("écrit", p)
    else:
        print("Usage : python3 gen-decors.py export ../assets/img")
