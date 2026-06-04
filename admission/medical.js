    document.getElementById('inquiryForm').addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const description = document.getElementById('description').value;

      // Example action: You can replace this with an actual backend API for email submission
      alert(`Inquiry submitted!\n\nName: ${name}\nEmail: ${email}\nDescription: ${description}`);

      // Clear form after submission (Optional)
      document.getElementById('inquiryForm').reset();

      // Close the modal (Optional)
      var modal = bootstrap.Modal.getInstance(document.getElementById('inquiryModal'));
      modal.hide();
    });
