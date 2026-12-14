import { useState } from "react";
import { Button, ColorPicker, Input, Modal, Slider, Tabs } from "../src";
export default {
  title: "Examples",
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen", controls: { disable: true } },
};
function Toolbar() {
  const [brush, setBrush] = useState("Тушь"),
    [color, setColor] = useState("#234edb"),
    [width, setWidth] = useState(16);
  return (
    <main className="guide">
      <small className="kicker">Tabs　 /　 ColorPicker　 /　 Slider</small>
      <h1>Панель рисования</h1>
      <p>
        Выберите кисть, оттенок и толщину. Маркер оставляет полупрозрачный
        штрих.
      </p>
      <div className="demo">
        <div className="row">
          <Tabs
            label="Инструмент"
            options={["Тушь", "Маркер"]}
            value={brush}
            onChange={setBrush}
          />
          <ColorPicker
            colors={["#234edb", "#f7562a", "#ffbe38", "#23805c", "#191e31"]}
            value={color}
            onChange={setColor}
          />
          <Slider
            label="Размер"
            min={1}
            max={60}
            unit=" px"
            value={width}
            onChange={setWidth}
          />
        </div>
        <svg viewBox="0 0 720 200" role="img" aria-label="Образец штриха">
          <path
            d="M60 118 Q160 -5 136 111 T260 80 T348 115 T462 97 T655 85"
            fill="none"
            stroke={color}
            strokeWidth={width}
            strokeLinecap="round"
            opacity={brush === "Маркер" ? 0.38 : 1}
          />
        </svg>
        <output>
          {brush} · {color} · {width} px
        </output>
      </div>
    </main>
  );
}
export const DrawingToolbar = { render: () => <Toolbar /> };
function Export() {
  const [open, setOpen] = useState(false),
    [name, setName] = useState("Мой эскиз"),
    [done, setDone] = useState("");
  const filename = name
    .trim()
    .replace(/\.png$/i, "")
    .trim();
  const error = !filename
    ? "Введите имя файла"
    : /[<>:"/\\|?*]/.test(filename)
      ? "Уберите специальные символы"
      : "";
  function save() {
    const c = document.createElement("canvas");
    c.width = 960;
    c.height = 480;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#fffcf4";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#234edb";
    ctx.font = "700 160px Caveat";
    ctx.textAlign = "center";
    ctx.fillText("Mizu", 480, 280);
    const a = document.createElement("a");
    a.download = filename + ".png";
    a.href = c.toDataURL();
    a.click();
    setDone(a.download);
    setOpen(false);
  }
  return (
    <main className="guide">
      <small className="kicker">Modal　 /　 Input　 /　 Button</small>
      <h1>Экспорт рисунка</h1>
      <p>
        Скачайте образец с надписью Mizu. Чтобы увидеть ошибку, очистите поле
        имени. Escape закрывает окно.
      </p>
      <Button onClick={() => setOpen(true)}>Экспортировать</Button>
      <p role="status">{done && "Запрошена загрузка файла " + done}</p>
      <Modal
        title="Сохранить образец"
        open={open}
        onClose={() => setOpen(false)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!error) save();
          }}
        >
          <Input
            label="Имя файла"
            value={name}
            error={error}
            onChange={(e) => setName(e.target.value)}
            maxLength={80}
          />
          <p>PNG · 960 × 480 px</p>
          <Button type="submit" disabled={!!error}>
            Скачать PNG
          </Button>
        </form>
      </Modal>
    </main>
  );
}
export const ExportForm = { render: () => <Export /> };
