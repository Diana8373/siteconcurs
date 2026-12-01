import './lucruri3.css';
import {Link} from "react-router-dom"
function Apasat1() {
    var element = document.getElementById("primul");
    element.classList.toggle("completat");
}
function Apasat2() {
    var element = document.getElementById("aldoilea");
    element.classList.toggle("completat");
}
function Apasat3() {
    var element = document.getElementById("altreilea");
    element.classList.toggle("completat");
}
function Lucruri3() {
    return (
        <>
            <div className="tot6">
                <Link to="/info" className="inapoi"><p>Inapoi</p></Link>
                <div classname="flip-scene">
                    <div className="flip-card" id="primul">
                        <div className="lucruri3">
                            <div className="pozarandom"></div>
                            <p className="paragrafe">Trei lucruri pe care le vezi</p>
                            <input type="text" required="text" className="necompletat" placeholder="Type here..." />
                            <input type="text" required="text" className="necompletat" placeholder="Type here..." />
                            <input type="text" required="text" className="necompletat" placeholder="Type here..." />
                            <button className="submitbutton" id="Vazut" onClick={Apasat1}>Submit</button>
                        </div>
                        <div className="back">
                            <button className="submitbutton" id="Vazut" onClick={Apasat1}>Submit</button>
                        </div>
                    </div>
                </div>
                <div classname="flip-scene">
                    <div className="flip-card" id="aldoilea">
                        <div className="lucruri3">
                            <div className="pozarandom"></div>
                            <p className="paragrafe">Trei lucruri pe care le vezi</p>
                            <input type="text" required="text" className="necompletat" placeholder="Type here..." />
                            <input type="text" required="text" className="necompletat" placeholder="Type here..." />
                            <input type="text" required="text" className="necompletat" placeholder="Type here..." />
                            <button className="submitbutton" id="Vazut" onClick={Apasat2}>Submit</button>
                        </div>
                        <div className="back">
                            <button className="submitbutton" id="Vazut" onClick={Apasat2}>Submit</button>
                        </div>
                    </div>
                </div>
                <div classname="flip-scene">
                    <div className="flip-card" id="altreilea">
                        <div className="lucruri3">
                            <div className="pozarandom"></div>
                            <p className="paragrafe">Trei lucruri pe care le vezi</p>
                            <input type="text" required="text" className="necompletat" placeholder="Type here..." />
                            <input type="text" required="text" className="necompletat" placeholder="Type here..." />
                            <input type="text" required="text" className="necompletat" placeholder="Type here..." />
                            <button className="submitbutton" id="Vazut" onClick={Apasat3}>Submit</button>
                        </div>
                        <div className="back">
                            <button className="submitbutton" id="Vazut" onClick={Apasat3}>Submit</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Lucruri3;