from moviepy.editor import ImageClip, AudioFileClip
import io
import tempfile
import os

def generate_local_video(image_bytes: bytes, audio_bytes: bytes):
    """
    Combines image and audio into a video text.
    Returns video bytes (mp4).
    """
    # Create temp files because moviepy needs file paths mostly
    with tempfile.NamedTemporaryFile(suffix=".jpg", delete=False) as tf_img:
        tf_img.write(image_bytes)
        img_path = tf_img.name
        
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf_audio:
        tf_audio.write(audio_bytes)
        audio_path = tf_audio.name
        
    output_path = tempfile.mktemp(suffix=".mp4")
    
    try:
        # Load audio
        audio_clip = AudioFileClip(audio_path)
        
        # Create image clip with duration of audio
        video_clip = ImageClip(img_path).set_duration(audio_clip.duration)
        video_clip = video_clip.set_audio(audio_clip)
        
        # Write to file
        # codec='libx264' is standard. fps=24
        video_clip.write_videofile(output_path, fps=24, codec="libx264", audio_codec="aac")
        
        # Read back bytes
        with open(output_path, "rb") as f:
            video_bytes = f.read()
            
        return video_bytes
        
    finally:
        # Cleanup
        try:
            if os.path.exists(img_path): os.remove(img_path)
            if os.path.exists(audio_path): os.remove(audio_path)
            if os.path.exists(output_path): os.remove(output_path)
        except:
            pass
