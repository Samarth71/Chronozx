"""Text from PDFs, scans and photos; study details from DICOM."""
import io
import pydicom
import pypdfium2
import pytesseract
from PIL import Image, ImageOps

def text_from(data: bytes) -> str:
    if data[:4] != b"%PDF":
        return pytesseract.image_to_string(ImageOps.exif_transpose(Image.open(io.BytesIO(data))), config="--psm 6")
    out = []
    pdf = pypdfium2.PdfDocument(data)
    for i in range(min(len(pdf), 10)):
        page = pdf[i]
        text = page.get_textpage().get_text_range()
        if len(text.strip()) < 40:  # scanned page
            text = pytesseract.image_to_string(page.render(scale=2.5).to_pil(), config="--psm 6")
        out.append(text)
    return "\n".join(out)

def dicom_info(data: bytes) -> dict:
    ds = pydicom.dcmread(io.BytesIO(data), stop_before_pixels=True)
    keys = ("Modality", "StudyDate", "StudyDescription", "BodyPartExamined")
    return {k: str(ds.get(k, "") or "") for k in keys}
