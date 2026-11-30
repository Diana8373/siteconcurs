import './resurse.css'
import Bar from '../searchbar/bar.jsx';
function Resurse() {
    return (
        <>
            <Bar />
            <div className="sus7">
                <h1 className="titlu">Resurse pentru diagnosticare si tratament</h1>
                <div id="redirectionare">
                    <p className="paragrafe">Apasa aici pentru a accesa site-ul PAXonline!</p>
                    <button id="butonPAX" onClick={() => window.open('https://www.paxonline.net/', '_blank')}>Accesare</button>
                </div>
            </div>
            <div className="tot7">
                <div className="tot7text">
                    <h2>Ce este PAXonline?</h2>
                    <p className="paragrafe">PAXonline este o clinică online dedicată terapiei științifice a anxietatii. Aceasta oferă servicii atat pentru pacienti, cat si pentru medici si psihoterapeuti, reprezentand un centru important pentru cercetările recente in psihologie și științele cognitive. De altfel, PAXonline încurajează în mod activ accesul la servicii de psihoterapie de calitate pentru un public cât mai mare.</p>
                    <h2>De ce ar trebui sa apelați la PAXonline?</h2>
                    <p className="paragrafe">Site-ul acesta nu este licentiat si nu poate tine locul unei evaluari sau a unui tratament de psihoterapie. Scopul sau este strict de a informa publicul si de a incuraja constientizarea tot mai mare cu privire la anxietatea in randul tinerilor. In cazul in care simtiti ca dumneavoastra sau cineva drag sufera de o asemenea tulburare, PAXonline este cel care poate oferi resursele necesare pentru un diagnostic clar si inceperea tratamentului.</p>
                    <h2>Ce resurse găsiti în cadrul Paxonline?</h2>
                    <p className="paragrafe">Daca va afalti in pozitia de pacient, aveti acces la:</p>
                    <div id="lista">
                        <ol id="listaresurse">
                            <li>Evaluare psihologica gratuita care determina tipul tulburarii de anxietate si recomanda diverse repere pentru inceperea tratamentului. Mai mult, exista si evaluari contra-cost care sunt mai precise si care ofera un set de rezultate mai detaliate.</li>
                            <li>Tratament psihologic online prin module terapeutice, o parte din acestea fiind gratuite</li>
                            <li>Sedinte online de psihoterapie</li>
                            <li>Resurse si informatii valide despre anxietate</li>
                        </ol>
                    </div>
                    <p className="paragrafe">Pentru psihoterapeuti si medici, resursele raman in mare parte aceleasi, putand fi utilizate pentru simplificarea procesului de diagnosticare si a tratamentului. Cu toate acestea, au oportunitatea de a colabora si de a discuta cu alți oameni licentiati din domeniu.</p>
                </div>
            </div>
        </>
    )
}
export default Resurse