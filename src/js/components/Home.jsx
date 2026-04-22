import { Navbar } from "./Navbar";
import { Jumbotron } from "./Jumbotron";
import Card from "./Card"; 
import { Footer } from "./Footer"; 

const Home = () => {
	return ( 
		<div>
			<Navbar />
			<div className="container mt-5 pt-4">
				<Jumbotron />
				<div className="row text-center">
					<div className="col-lg-3 col-md-6 mb-4">
						<Card 
							title="Card title" 
							description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa, ipsam, eligendi, in quo sunt possimus non incidunt odit vero aliquid similique quaerat." 
							imageUrl="https://www.hillspet.es/content/dam/cp-sites-aem/hills/hills-pet/articles/body/g/golden-retriever-puppy-running-outside.jpg" 
						/>
					</div>
					<div className="col-lg-3 col-md-6 mb-4">
						<Card 
							title="Card title" 
							description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa, ipsam, eligendi, in quo sunt possimus non incidunt odit vero aliquid similique quaerat." 
							imageUrl="https://www.hillspet.es/content/dam/cp-sites-aem/hills/hills-pet/articles/body/g/golden-retriever-puppy-running-outside.jpg" 
						/>
					</div>
					<div className="col-lg-3 col-md-6 mb-4">
						<Card 
							title="Card title" 
							description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa, ipsam, eligendi, in quo sunt possimus non incidunt odit vero aliquid similique quaerat." 
							imageUrl="https://www.hillspet.es/content/dam/cp-sites-aem/hills/hills-pet/articles/body/g/golden-retriever-puppy-running-outside.jpg" 
						/>
					</div>
					<div className="col-lg-3 col-md-6 mb-4">
						<Card 
							title="Card title" 
							description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa, ipsam, eligendi, in quo sunt possimus non incidunt odit vero aliquid similique quaerat." 
							imageUrl="https://www.hillspet.es/content/dam/cp-sites-aem/hills/hills-pet/articles/body/g/golden-retriever-puppy-running-outside.jpg"
						/>
					</div>
				</div>
			</div>
			<Footer />
		</div>
	);
};

export default Home;
