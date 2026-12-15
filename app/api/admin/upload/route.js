
import { put } from "@vercel/blob";
import requireAdmin from "../../../../lib/requireAdmin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    // Only logged-in admins can upload images.
    if (!(await requireAdmin())) {
      return Response.json(
        { message: "Unauthorized. Please log in again." },
        { status: 403 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("image");

    if (!file || typeof file === "string" || file.size === 0) {
      return Response.json(
        { message: "Please select a saree image." },
        { status: 400 }
      );
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
    ];

    if (!allowedTypes.includes(file.type)) {
      return Response.json(
        { message: "Only JPG, PNG, WEBP and AVIF images are allowed." },
        { status: 400 }
      );
    }

    // Keep uploads small enough for a Vercel server upload.
    const maxSize = 4 * 1024 * 1024;

    if (file.size > maxSize) {
      return Response.json(
        { message: "Image must be smaller than 4 MB." },
        { status: 400 }
      );
    }

    const extension = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
      "image/avif": "avif",
    }[file.type];

    const blob = await put(
      `sarees/${Date.now()}-${crypto.randomUUID()}.${extension}`,
      file,
      {
        access: "public",
        addRandomSuffix: true,
        contentType: file.type,
      }
    );

    return Response.json({
      message: "Image uploaded successfully.",
      url: blob.url,
    });
  } catch (error) {
    console.error("Saree image upload error:", error);

    return Response.json(
      { message: "Image upload failed. Please try again." },
      { status: 500 }
    );
  }
}
