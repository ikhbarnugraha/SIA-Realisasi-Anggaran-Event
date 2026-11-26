
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const loginButton = document.getElementById("loginButton");

// Periksa apakah pengguna sudah login
(async function checkExistingSession() {
    const { data, error } = await supabaseClient.auth.getSession();

    if (!error && data.session) {
        window.location.replace("./index.html");
    }
})();

// Proses login
loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    loginButton.disabled = true;
    loginButton.textContent = "Memproses...";
    loginMessage.textContent = "";

    try {
        const { data, error } =
            await supabaseClient.auth.signInWithPassword({
                email: email,
                password: password
            });

        if (error) {
            loginMessage.textContent = error.message;
            return;
        }

        if (data.session) {
            window.location.replace("./index.html");
        }

    } catch (error) {
        loginMessage.textContent = "Terjadi kesalahan. Coba lagi.";
        console.error(error);

    } finally {
        loginButton.disabled = false;
        loginButton.textContent = "Login";
    }
});

// ========================================
// FITUR BUAT PASSWORD / LUPA PASSWORD
// ========================================

const forgotPasswordButton = document.getElementById(
    "forgotPasswordButton"
);

forgotPasswordButton.addEventListener("click", async function () {

    const email = document.getElementById("email").value.trim();

    if (!email) {
        loginMessage.textContent = "Masukkan email terlebih dahulu.";
        return;
    }

    forgotPasswordButton.disabled = true;
    forgotPasswordButton.textContent = "Mengirim email...";

    try {
        const { error } = await supabaseClient.auth.resetPasswordForEmail(
            email,
            {
                redirectTo:
                    "https://ikhbarnugraha.github.io/SIA-Realisasi-Anggaran-Event/set-password.html"
            }
        );

        if (error) {
            loginMessage.textContent =
                "Gagal mengirim email: " + error.message;
            return;
        }

        loginMessage.textContent =
            "Permintaan berhasil. Periksa inbox atau spam Gmail kamu.";

    } catch (error) {
        loginMessage.textContent =
            "Terjadi kesalahan. Silakan coba lagi.";

        console.error(error);

    } finally {
        forgotPasswordButton.disabled = false;
        forgotPasswordButton.textContent =
            "Buat Password / Lupa Password";
    }
});
