
const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", async function () {

        const confirmed = confirm(
            "Apakah kamu yakin ingin logout?"
        );

        if (!confirmed) {
            return;
        }

        logoutButton.disabled = true;
        logoutButton.textContent = "Logging out...";

        try {

            const { error } =
                await supabaseClient.auth.signOut();

            if (error) {
                throw error;
            }

            window.location.replace("./login.html");

        } catch (error) {

            console.error("Logout error:", error);

            alert("Gagal logout: " + error.message);

            logoutButton.disabled = false;
            logoutButton.textContent = "Logout";

        }

    });

}
