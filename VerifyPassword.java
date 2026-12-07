import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Scanner;

public class VerifyPassword {

    public static void main(String[] args)
            throws NoSuchAlgorithmException, IOException {

        // Create Scanner object
        Scanner input = new Scanner(System.in);

        // Output message "Enter a password:" on-screen
        System.out.print("Enter a password: ");

        // Read a String in from keyboard, store in a String variable
        String password = input.nextLine();

        // Hash the entered password using the generateHash() method below
        String enteredHash = generateHash(password);

        // Read the stored hash value from the hashedpassword.txt file into a String
        BufferedReader reader = new BufferedReader(new FileReader("hashedpassword.txt"));
        String storedHash = reader.readLine();
        reader.close();

        // Compare the two hashes
        if (enteredHash.equals(storedHash)) {
            System.out.println("Valid password");
        } else {
            System.out.println("INVALID password!");
        }

        // Close keyboard scanner
        input.close();
    }

    public static String generateHash(String password)
            throws NoSuchAlgorithmException {

        // Create SHA-256 hash
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        byte[] hashBytes = md.digest(password.getBytes());

        // Convert hash bytes to hexadecimal string
        StringBuilder hashString = new StringBuilder();

        for (byte b : hashBytes) {
            hashString.append(String.format("%02x", b));
        }

        return hashString.toString();
    }
}