import React, { useState } from 'react'
import styles from './ListadoMateriales.module.css'
import { materiales } from '../data/materialesData'

const ListadoMateriales = () => {
  const [activo, setActivo] = useState(null)
  const [imagenGrande, setImagenGrande] = useState(null)

  const toggle = index => {
    setActivo(activo === index ? null : index)
  }

  return (
    <section className={styles.container}>
      {materiales.map((material, index) => (
        <div key={index} className={styles.categoria}>
          <div className={styles.header} onClick={() => toggle(index)}>
            <h2>{material.tipo}</h2>
            <span>{activo === index ? '⯆' : '⯈'}</span>
          </div>

          {activo === index && (
            <div className={styles.grid}>
              {material.items.map((item, i) => (
                <div
                  key={i}
                  className={styles.item}
                  onClick={() => setImagenGrande(item.imagen)}
                >
                  <img
                    src={item.imagen}
                    alt={material.tipo + ' - ' + (i + 1)}
                  />
                  <p>{item.nombre}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {imagenGrande && (
        <div className={styles.overlay} onClick={() => setImagenGrande(null)}>
          <img
            className={styles.zoomedImg}
            src={imagenGrande}
            alt='Zoom'
            onWheel={e => {
              e.stopPropagation()
              const img = e.currentTarget
              const currentScale = Number(img.dataset.scale) || 1
              const newScale =
                e.deltaY < 0 ? currentScale + 0.1 : currentScale - 0.1
              img.style.transform = `scale(${Math.max(
                1,
                Math.min(newScale, 5)
              )})`
              img.dataset.scale = newScale
            }}
            data-scale='1'
          />
        </div>
      )}
    </section>
  )
}

export default ListadoMateriales
