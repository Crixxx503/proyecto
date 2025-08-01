    let currentPage = 1;
    const totalPages = 11;

    function nextPage() {
      if (currentPage < totalPages) {
        const page = document.getElementById(`page${currentPage}`);
        page.classList.add("flipped");
        currentPage++;
      }
    }

    function prevPage() {
      if (currentPage > 1) {
        currentPage--;
        const page = document.getElementById(`page${currentPage}`);
        page.classList.remove("flipped");
      }
    }

    // Guardar nota
    const note = document.getElementById('userNote');
    if (note) {
      note.value = localStorage.getItem('userNote') || "";
      note.addEventListener('input', () => {
        localStorage.setItem('userNote', note.value);
      });
    }