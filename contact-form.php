<?php
if($_SERVER["REQUEST_METHOD"] == "POST"){
    $name = strip_tags(trim($_POST["name"]));
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
    $message = trim($_POST["message"]);

    $recipient = "ferdyyulistyo@gmail.com"; // ganti dengan emailmu
    $subject = "Pesan dari $name";

    $email_content = "Nama: $name\n";
    $email_content .= "Email: $email\n\n";
    $email_content .= "Pesan:\n$message\n";

    $email_headers = "From: $name <$email>";

    if(mail($recipient, $subject, $email_content, $email_headers)){
        echo "Terima kasih! Pesanmu sudah terkirim.";
    } else {
        echo "Oops! Ada masalah saat mengirim pesan.";
    }
}
?>
