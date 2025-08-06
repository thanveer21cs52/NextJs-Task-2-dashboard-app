"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faSignOut } from "@fortawesome/free-solid-svg-icons";

import { faHome } from "@fortawesome/free-regular-svg-icons";
import { faDashboard } from "@fortawesome/free-solid-svg-icons/faDashboard";
import { faArrowRotateBackward } from "@fortawesome/free-solid-svg-icons/faArrowRotateBackward";
import { faBackwardFast } from "@fortawesome/free-solid-svg-icons/faBackwardFast";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons/faArrowLeft";
import { faXmarkSquare } from "@fortawesome/free-solid-svg-icons/faXmarkSquare";
function Signout() {
    return (
        <FontAwesomeIcon icon={faSignOut} />
    );
}

export default Signout;

export function Home(){
    return (
        <FontAwesomeIcon icon={faHome} />
    );



}
export function Dashboard(){
    return (
        <FontAwesomeIcon icon={faDashboard} />
    );



}
export function Backward(){
    return (
        <FontAwesomeIcon icon={faArrowLeft} />
    );



}
export function Xmark(){
    return (
        <FontAwesomeIcon icon={faXmarkSquare} />
    );



}