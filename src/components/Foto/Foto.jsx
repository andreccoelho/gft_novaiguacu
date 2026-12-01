import FOTOS from "../../data/fotos.json";

// Foto responsiva: AVIF com WebP de reserva, várias larguras, width/height
// reais (evita salto de layout) e lazy loading, exceto quando `prioridade`.
// Para gerar os arquivos: python3 scripts/otimizar-fotos.py
const PASTA = "imagens/fotos/";

const srcset = (nome, ext) =>
  FOTOS[nome].larguras.map((w) => `${PASTA}${nome}-${w}.${ext} ${w}w`).join(", ");

export const fotoUrl = (nome, largura) => {
  const { larguras } = FOTOS[nome];
  const w = larguras.find((l) => l >= largura) || larguras[larguras.length - 1];
  return `${PASTA}${nome}-${w}.webp`;
};

const Foto = ({ nome, alt, sizes = "100vw", prioridade = false, ...rest }) => {
  const f = FOTOS[nome];
  if (!f) throw new Error(`Foto "${nome}" não existe em fotos-originais/`);

  return (
    <picture>
      <source type="image/avif" srcSet={srcset(nome, "avif")} sizes={sizes} />
      <img
        src={fotoUrl(nome, 800)}
        srcSet={srcset(nome, "webp")}
        sizes={sizes}
        width={f.w}
        height={f.h}
        alt={alt}
        loading={prioridade ? "eager" : "lazy"}
        decoding={prioridade ? "sync" : "async"}
        fetchpriority={prioridade ? "high" : undefined}
        {...rest}
      />
    </picture>
  );
};

export default Foto;
