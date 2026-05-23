import os, pdfplumber, sys

folder = "C:\\Users\\PRADI\\Downloads\\learn\\Namm_Uzhavu\\notes"
filename = "Namma Uzhavu_ India’s Direct Farm-Commerce Platform.pdf"
path = os.path.join(folder, filename)

with open("C:\\Users\\PRADI\\Downloads\\learn\\Namm_Uzhavu\\notes\\extracted.txt", "w", encoding="utf-8") as out:
    with pdfplumber.open(path) as pdf:
        out.write(f"Total pages: {len(pdf.pages)}\n")
        for i, page in enumerate(pdf.pages):
            out.write(f"\n--- PAGE {i+1} ---\n")
            text = page.extract_text()
            if text:
                out.write(text + "\n")

print("Done!")
