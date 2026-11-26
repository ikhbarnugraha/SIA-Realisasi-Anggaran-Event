
(async function protectPage() {
    try {
        const { data, error } =
            await supabaseClient.auth.getSession();

        if (error || !data.session) {
            window.location.replace("./login.html");
            return;
        }

        console.log("User sudah login:", data.session.user.email);

    } catch (error) {
        console.error("Pemeriksaan login gagal:", error);
        window.location.replace("./login.html");
    }
})();
