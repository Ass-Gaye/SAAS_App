from fastapi import FastAPI, UploadFile, File

from PIL import Image

import numpy as np

import tensorflow as tf

from disease_advice import DISEASE_ADVICE

app = FastAPI()

model = tf.keras.models.load_model(

    "model/crop_disease_model.h5"

)

CLASS_NAMES = [

    "Healthy",

    "Rice_Blast",

]