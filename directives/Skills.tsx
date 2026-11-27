import type { DirectiveProps } from "nefantaris";
import ChipList from "../components/ChipList";
import { childNodes, isTag, listItemsOf } from "../components/contentNodes";
import Prose from "../components/Prose";

const Skills = ({ children }: DirectiveProps) => {
    const nodes = childNodes(children);
    const list = nodes.find((node) => isTag(node, "ul"));
    const rest = nodes.filter((node) => node !== list);

    return (
        <div data-part="skills" data-skills="" className="mt-5">
            {list && <ChipList size="md" items={listItemsOf(list)} />}
            {rest.length > 0 && <Prose className="mt-5">{rest}</Prose>}
        </div>
    );
};

export default Skills;
