import { useLoader } from "@react-three/fiber";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";

export function useOBJLoader(url: string) {
	return useLoader(OBJLoader, url);
}
