import LocalGame from "./LocalGame";

export default function LocalGame3DWrapper(props: { mode: "VsAI" | "VsGuest"; username: string }) {
    return <LocalGame {...props} dimension={3} />;//3 = 3d renderer, else classic renderer
}