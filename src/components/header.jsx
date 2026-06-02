import { Link } from "react-router";

export default function Header(){
    return <>
    <header>
        <div className="header">
            <div>logo</div>
            <div className="middle-header">
                <Link to="/"><div>home</div> </Link>
               <Link to="/about"><div>About</div></Link> 
               <Link to="/contact"><div>contact</div></Link> 
            </div>
        </div>
    </header>
    </>
}