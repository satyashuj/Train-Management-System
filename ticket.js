function downloadTicket() {
    const { jsPDF } = window.jspdf;
    let pdf = new jsPDF();

    pdf.text("Train Ticket", 20, 20);
    pdf.text("Passenger Name: " +
        document.getElementById("pname").value, 20, 40);
    pdf.text("Train: Rajdhani Express", 20, 60);
    pdf.text("Status: Confirmed", 20, 80);

    pdf.save("ticket.pdf");
}
