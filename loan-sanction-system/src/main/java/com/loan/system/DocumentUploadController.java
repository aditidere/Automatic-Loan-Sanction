package com.loan.system;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/documents")
@CrossOrigin(origins = "*")
public class DocumentUploadController {
    private static final String UPLOAD_DIR =
            System.getProperty("user.dir") + "/src/main/resources/uploads/";
    @PostMapping("/upload")
    public ResponseEntity<Map<String, String>> uploadDocuments(
            @RequestParam("panCard") MultipartFile panCard,
            @RequestParam("aadhaarCard") MultipartFile aadhaarCard,
            @RequestParam("salarySlip") MultipartFile salarySlip,
            @RequestParam("panNumber") String panNumber) {

        Map<String, String> response = new HashMap<>();

        try {
            // Create directory if it doesn't exist
           // Files.createDirectories(Paths.get(UPLOAD_DIR + panNumber));

            // Save each file
            saveFile(panCard, UPLOAD_DIR + panNumber + "/pan_" + panCard.getOriginalFilename());
            saveFile(aadhaarCard, UPLOAD_DIR + panNumber + "/aadhaar_" + aadhaarCard.getOriginalFilename());
            saveFile(salarySlip, UPLOAD_DIR + panNumber + "/salary_" + salarySlip.getOriginalFilename());

            response.put("status", "SUCCESS");
            response.put("message", "Documents uploaded successfully");
            return ResponseEntity.ok(response);

        } catch (IOException e) {
            e.printStackTrace();
            response.put("status", "FAILED");
            response.put("message", "Upload failed: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    private void saveFile(MultipartFile file, String path) throws IOException {
        File dest = new File(path);
        dest.getParentFile().mkdirs(); // ensures directory exists
        file.getInputStream().transferTo(new java.io.FileOutputStream(dest));
    }
}