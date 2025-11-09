// importing custom css for TicketCards
import "./TicketCards.css";

// creating the TicketCards component
const TicketCards = ({
  tickets = [], // created an array of ticket objects to override defaults if provided
}) => {
  // setting up default ticket data with details like title, description, price, and image
  const defaultTickets = [
    {
      id: 1, // unique id track the ticket
      title: "VIP Experience", // type of ticket
      description: "Premium seating, meet & greet, exclusive merchandise", // info about the ticket
      price: "$299", // price of the ticket
      image:
        "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80", //ticket image
      featured: true, // makes the ticket highlighted
    },
    {
      id: 2,
      title: "General Admission",
      description: "Standing room, general access to the venue",
      price: "$89",
      image:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      featured: false,
    },
    {
      id: 3,
      title: "Premium Seating",
      description: "Reserved seating with great views",
      price: "$149",
      image:
        "https://www.hdwallpapers.in/download/american_rapper_travis_scott_is_sitting_on_brown_couch_wearing_white_dress_hd_travis_scott-2560x1440.jpg",
      featured: false,
    },
  ];

  // choosing which tickets to display, using custom tickets if provided, otherwise falling back to defaults
  const ticketsToUse = tickets.length > 0 ? tickets : defaultTickets;

  // showing the ticket cards section
  return (
    // main section wrapper for the ticket cards
    <section className="ticket-cards">
      {/* div to center and organize the content */}
      <div className="container">
        <h2 className="ticket-cards-title">Choose Your Experience</h2>
        <p className="ticket-cards-subtitle">
          Select the perfect ticket for your Travis Scott concert experience
        </p>
        <div className="ticket-cards-grid">
          {/* // looping through tickets to create individual cards */}
          {ticketsToUse.map((ticket) => (
            // individual ticket card with conditional 'featured' class
            <div
              key={ticket.id}
              className={`ticket-card ${ticket.featured ? "featured" : ""}`}
            >
              <div className="ticket-card-image">
                <img src={ticket.image} alt={ticket.title} />
                {ticket.featured && (
                  <div className="featured-badge">Most Popular</div>
                )}
              </div>
              <div className="ticket-card-content">
                <h3 className="ticket-card-title">{ticket.title}</h3>
                <p className="ticket-card-description">{ticket.description}</p>
                <div className="ticket-card-price">
                  <span className="price-amount">{ticket.price}</span>
                  <span className="price-period">per ticket</span>
                </div>
                <button className="ticket-card-button">Select Tickets</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// exporting TicketCards component
export default TicketCards;
